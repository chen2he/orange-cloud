import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { confirmSubscription, unsubscribe } from "@/lib/subscribers/store";

// 确认 / 退订。只接受 POST：邮件安全网关会预先 GET 信里的链接，不能让它替用户点掉。
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest): Promise<NextResponse> {
	let body: { token?: unknown; action?: unknown };
	try {
		body = (await request.json()) as typeof body;
	} catch {
		return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
	}
	const token = typeof body?.token === "string" ? body.token : "";
	if (!token || (body.action !== "confirm" && body.action !== "unsubscribe")) {
		return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
	}

	const { env } = getCloudflareContext();
	if (body.action === "unsubscribe") {
		await unsubscribe(env.IAP_DB, token); // 已删过也算成功
		return NextResponse.json({ ok: true });
	}
	const ok = await confirmSubscription(env.IAP_DB, token);
	return NextResponse.json(ok ? { ok } : { ok, reason: "not_found" }, { status: ok ? 200 : 404 });
}
