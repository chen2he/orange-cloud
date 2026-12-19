"use client";

import { useState, type FormEvent } from "react";
import type { NoticeContent } from "@/lib/notice/content";

type Strings = Pick<
	NoticeContent,
	"formH" | "formP" | "emailLabel" | "submit" | "submitting" | "okTitle" | "okBody" | "errEmail" | "errGeneric"
>;

export default function LaunchSignupForm({ s, locale }: { s: Strings; locale: string }) {
	const [email, setEmail] = useState("");
	const [state, setState] = useState<"idle" | "submitting" | "ok">("idle");
	const [err, setErr] = useState("");

	async function submit(e: FormEvent) {
		e.preventDefault();
		if (state === "submitting") return;
		setState("submitting");
		setErr("");
		try {
			const r = await fetch("/api/subscribe", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ email, locale }),
			});
			const j = (await r.json()) as { ok: boolean; reason?: string };
			if (j.ok) {
				setState("ok");
				return;
			}
			setErr(j.reason === "bad_email" ? s.errEmail : s.errGeneric);
		} catch {
			setErr(s.errGeneric);
		}
		setState("idle");
	}

	if (state === "ok") {
		return (
			<div role="status">
				<h2 className="f-display text-[22px] font-bold t-primary">{s.okTitle}</h2>
				<p className="mt-2.5 text-[15px] leading-relaxed t-secondary">{s.okBody}</p>
			</div>
		);
	}

	return (
		<form onSubmit={submit} noValidate>
			<h2 className="f-display text-[22px] font-bold t-primary">{s.formH}</h2>
			<p className="mt-2.5 text-[15px] leading-relaxed t-secondary">{s.formP}</p>
			<label className="mt-5 block text-[13px] font-medium t-primary" htmlFor="launch-email">
				{s.emailLabel}
			</label>
			<div className="mt-2 flex flex-col gap-3 sm:flex-row">
				<input
					id="launch-email"
					type="email"
					dir="ltr"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					autoComplete="email"
					aria-invalid={err ? true : undefined}
					aria-describedby={err ? "launch-email-error" : undefined}
					className="min-w-0 flex-1 rounded-[12px] px-[13px] py-[11px] text-[16px] t-primary"
					style={{ border: "1px solid var(--divider)", background: "rgba(255,255,255,0.5)" }}
				/>
				<button
					type="submit"
					disabled={state === "submitting"}
					className="cta-store justify-center"
					style={{ border: "none", cursor: "pointer", fontSize: "15px", padding: "11px 24px", opacity: state === "submitting" ? 0.7 : 1 }}
				>
					{state === "submitting" ? s.submitting : s.submit}
				</button>
			</div>
			{err ? (
				<p id="launch-email-error" className="mt-3 text-[13px]" style={{ color: "var(--oc-orange-pressed)" }} role="alert">
					{err}
				</p>
			) : null}
		</form>
	);
}
