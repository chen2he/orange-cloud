import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { routing } from "@/i18n/routing";
import type { EmailBinding } from "@/lib/notify/email";
import { sendConfirmEmail } from "@/lib/subscribers/email";
import { normalizeEmail, releaseCooldown, requestSubscription } from "@/lib/subscribers/store";

// 登记新版上线通知：写 pending 并发确认信，本人确认后才生效。
// 反枚举：格式正确就回 ok，不透露该邮箱是否已登记。
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest): Promise<NextResponse> {
	let body: { email?: unknown; locale?: unknown };
	try {
		body = (await request.json()) as typeof body;
	} catch {
		return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
	}
	const email = normalizeEmail(body?.email);
	if (!email) return NextResponse.json({ ok: false, reason: "bad_email" }, { status: 400 });
	const locale = routing.locales.find((l) => l === body.locale) ?? routing.defaultLocale;

	const { env, ctx } = getCloudflareContext();
	const binding = (env as { EMAIL?: EmailBinding }).EMAIL;
	// 没有发信能力就如实报错，不让用户白等一封不会来的确认信
	if (!binding) return NextResponse.json({ ok: false, reason: "unavailable" }, { status: 503 });

	const token = await requestSubscription(env.IAP_DB, email, locale);
	if (token) {
		ctx.waitUntil(
			sendConfirmEmail(binding, email, locale, token).catch(async (error: unknown) => {
				console.error("launch subscribe: confirm email failed", error instanceof Error ? error.message : error);
				await releaseCooldown(env.IAP_DB, token);
			}),
		);
	}
	return NextResponse.json({ ok: true });
}
