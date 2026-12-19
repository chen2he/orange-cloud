// 新版上线通知登记的 D1 读写。表结构见 migrations/0012_launch_subscribers.sql。

/** 同一地址的确认信冷却：防止拿别人的邮箱反复触发发信。 */
export const CONFIRM_COOLDOWN_MS = 60 * 60_000;
/** 未确认的登记最多保留多久。 */
export const PENDING_TTL_MS = 30 * 86_400_000;

/** 规范化邮箱；格式不对返回 null。 */
export function normalizeEmail(input: unknown): string | null {
	if (typeof input !== "string") return null;
	const email = input.trim().toLowerCase();
	if (email.length > 254 || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email)) return null;
	return email;
}

/**
 * 登记一个邮箱。需要发确认信时返回 token；已确认或仍在冷却期返回 null
 * （调用方对外一律回 ok，不泄露某邮箱是否登记过）。
 */
export async function requestSubscription(
	db: D1Database,
	email: string,
	locale: string,
	now: number = Date.now(),
): Promise<string | null> {
	await db
		.prepare(`DELETE FROM launch_subscribers WHERE status = 'pending' AND confirm_sent_at < ?`)
		.bind(now - PENDING_TTL_MS)
		.run();
	// 重发沿用原 token，先前那封确认信里的链接仍然有效
	const row = await db
		.prepare(
			`INSERT INTO launch_subscribers (email, token, locale, status, created_at, confirm_sent_at)
			 VALUES (?, ?, ?, 'pending', ?, ?)
			 ON CONFLICT (email) DO UPDATE
			 SET locale = excluded.locale, confirm_sent_at = excluded.confirm_sent_at
			 WHERE status = 'pending' AND confirm_sent_at < ?
			 RETURNING token`,
		)
		.bind(email, crypto.randomUUID(), locale, now, now, now - CONFIRM_COOLDOWN_MS)
		.first<{ token: string }>();
	return row?.token ?? null;
}

/** 发信失败时放开冷却，让用户可以立刻重试。 */
export async function releaseCooldown(db: D1Database, token: string, now: number = Date.now()): Promise<void> {
	await db
		.prepare(`UPDATE launch_subscribers SET confirm_sent_at = ? WHERE token = ? AND status = 'pending'`)
		.bind(now - CONFIRM_COOLDOWN_MS - 1, token)
		.run();
}

/** 确认登记；重复确认仍算成功，token 不存在返回 false。 */
export async function confirmSubscription(db: D1Database, token: string, now: number = Date.now()): Promise<boolean> {
	const res = await db
		.prepare(
			`UPDATE launch_subscribers SET status = 'confirmed', confirmed_at = COALESCE(confirmed_at, ?) WHERE token = ?`,
		)
		.bind(now, token)
		.run();
	return (res.meta?.changes ?? 0) > 0;
}

/** 退订：直接删除该行，不留邮箱。 */
export async function unsubscribe(db: D1Database, token: string): Promise<void> {
	await db.prepare(`DELETE FROM launch_subscribers WHERE token = ?`).bind(token).run();
}
