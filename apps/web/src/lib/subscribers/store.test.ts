// 针对真实 SQL 引擎（node:sqlite）的登记 / 确认 / 退订测试。
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { beforeEach, describe, expect, it } from "vitest";
import {
	CONFIRM_COOLDOWN_MS,
	PENDING_TTL_MS,
	confirmSubscription,
	normalizeEmail,
	releaseCooldown,
	requestSubscription,
	unsubscribe,
} from "./store";

class FakeStmt {
	private args: unknown[] = [];
	constructor(
		private readonly db: DatabaseSync,
		private readonly sql: string,
	) {}
	bind(...args: unknown[]): this {
		this.args = args;
		return this;
	}
	async run() {
		const info = this.db.prepare(this.sql).run(...(this.args as never[]));
		return { success: true, meta: { changes: Number(info.changes) } };
	}
	async first<T>() {
		return (this.db.prepare(this.sql).get(...(this.args as never[])) as T | undefined) ?? null;
	}
}

const schema = readFileSync(new URL("../../../migrations/0012_launch_subscribers.sql", import.meta.url), "utf8");
const NOW = 1_800_000_000_000;
let raw: DatabaseSync;
let db: D1Database;
const rows = () => raw.prepare("SELECT * FROM launch_subscribers").all() as Array<Record<string, unknown>>;

beforeEach(() => {
	raw = new DatabaseSync(":memory:");
	raw.exec(schema);
	db = { prepare: (sql: string) => new FakeStmt(raw, sql) } as unknown as D1Database;
});

describe("normalizeEmail", () => {
	it("去空格并转小写", () => expect(normalizeEmail("  Foo@Example.COM ")).toBe("foo@example.com"));
	it.each(["", "foo", "foo@bar", "a b@c.com", "a@b.com,c@d.com", 42, null])("拒绝 %s", (v) =>
		expect(normalizeEmail(v)).toBeNull(),
	);
});

describe("launch_subscribers（真实 SQL）", () => {
	it("首次登记 -> pending 并给出 token", async () => {
		const token = await requestSubscription(db, "a@b.com", "ja", NOW);
		expect(token).toBeTruthy();
		expect(rows()[0]).toMatchObject({ email: "a@b.com", locale: "ja", status: "pending", confirmed_at: null });
	});

	it("冷却期内不重发；过后重发且 token 不变", async () => {
		const token = await requestSubscription(db, "a@b.com", "en", NOW);
		expect(await requestSubscription(db, "a@b.com", "en", NOW + 1000)).toBeNull();
		expect(await requestSubscription(db, "a@b.com", "fr", NOW + CONFIRM_COOLDOWN_MS + 1)).toBe(token);
		expect(rows()).toHaveLength(1);
		expect(rows()[0].locale).toBe("fr");
	});

	it("发信失败放开冷却后可立即重试", async () => {
		const token = await requestSubscription(db, "a@b.com", "en", NOW);
		await releaseCooldown(db, token!, NOW);
		expect(await requestSubscription(db, "a@b.com", "en", NOW)).toBe(token);
	});

	it("确认可重复；确认后再登记不发信、不降级", async () => {
		const token = await requestSubscription(db, "a@b.com", "en", NOW);
		expect(await confirmSubscription(db, token!, NOW + 5)).toBe(true);
		expect(await confirmSubscription(db, token!, NOW + 9)).toBe(true);
		expect(await requestSubscription(db, "a@b.com", "en", NOW + PENDING_TTL_MS * 2)).toBeNull();
		expect(rows()[0]).toMatchObject({ status: "confirmed", confirmed_at: NOW + 5 });
	});

	it("无效 token 不能确认", async () => {
		expect(await confirmSubscription(db, "nope", NOW)).toBe(false);
	});

	it("退订删除整行，且只删自己", async () => {
		const token = await requestSubscription(db, "a@b.com", "en", NOW);
		await requestSubscription(db, "c@d.com", "en", NOW);
		await unsubscribe(db, token!);
		expect(rows().map((r) => r.email)).toEqual(["c@d.com"]);
	});

	it("过期未确认的登记会被清掉", async () => {
		await requestSubscription(db, "old@b.com", "en", NOW);
		await requestSubscription(db, "new@b.com", "en", NOW + PENDING_TTL_MS + 1);
		expect(rows().map((r) => r.email)).toEqual(["new@b.com"]);
	});
});
