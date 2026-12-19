// 新版通知登记的确认信，按登记时的语言发送。

import type { EmailBinding } from "@/lib/notify/email";
import { getNotice } from "@/lib/notice/content";
import { localeUrl } from "@/lib/site/urls";

const FROM = { email: "noreply@o-c.do", name: "Orange Cloud" } as const;

function manageUrl(locale: string, action: "confirm" | "unsubscribe", token: string): string {
	return localeUrl(locale, `/notice/manage?action=${action}&token=${encodeURIComponent(token)}`);
}

export async function sendConfirmEmail(binding: EmailBinding, to: string, locale: string, token: string): Promise<void> {
	const n = getNotice(locale);
	const confirm = manageUrl(locale, "confirm", token);
	const unsub = manageUrl(locale, "unsubscribe", token);
	const href = (url: string) => url.replace(/&/g, "&amp;");

	await binding.send({
		to,
		from: FROM,
		subject: n.mailSubject,
		text: [n.mailBody, "", confirm, "", n.mailIgnore, "", `${n.unsubTitle}: ${unsub}`].join("\n"),
		html: `<!doctype html>
<div dir="${locale === "ar" ? "rtl" : "ltr"}" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;color:#1c1c1e">
  <h1 style="font-size:20px;margin:0 0 14px">Orange Cloud</h1>
  <p style="margin:0 0 20px;color:#3a3a3c">${n.mailBody}</p>
  <p style="margin:0 0 24px"><a href="${href(confirm)}" style="display:inline-block;padding:13px 30px;border-radius:12px;background:#F48120;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none">${n.confirmButton}</a></p>
  <p style="margin:0 0 8px;color:#8e8e93;font-size:13px">${n.mailIgnore}</p>
  <p style="margin:0;color:#8e8e93;font-size:13px"><a href="${href(unsub)}" style="color:#8e8e93">${n.unsubTitle}</a></p>
</div>`,
	});
}
