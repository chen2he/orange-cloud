"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { NoticeContent } from "@/lib/notice/content";

type Strings = Pick<
	NoticeContent,
	| "confirmTitle" | "confirmBody" | "confirmButton" | "confirmedTitle"
	| "unsubTitle" | "unsubBody" | "unsubButton" | "unsubbedTitle"
	| "submitting" | "linkInvalid" | "errGeneric"
>;

/** 确认信 / 通知信里链接的落点：需要用户按一下按钮才生效。 */
export default function ManageSubscription({ s }: { s: Strings }) {
	const params = useSearchParams();
	const token = params.get("token") ?? "";
	const action = params.get("action") === "unsubscribe" ? "unsubscribe" : "confirm";
	const [state, setState] = useState<"idle" | "submitting" | "done">("idle");
	const [err, setErr] = useState("");

	async function run() {
		setState("submitting");
		setErr("");
		try {
			const r = await fetch("/api/subscribe/manage", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ token, action }),
			});
			if (r.ok) {
				setState("done");
				return;
			}
			setErr(r.status === 404 ? s.linkInvalid : s.errGeneric);
		} catch {
			setErr(s.errGeneric);
		}
		setState("idle");
	}

	const confirm = action === "confirm";
	if (state === "done") {
		return (
			<h1 className="f-display text-[26px] font-bold t-primary" role="status">
				{confirm ? s.confirmedTitle : s.unsubbedTitle}
			</h1>
		);
	}

	return (
		<>
			<h1 className="f-display text-[26px] font-bold t-primary">{confirm ? s.confirmTitle : s.unsubTitle}</h1>
			<p className="mt-3 text-[15px] leading-relaxed t-secondary">{token ? (confirm ? s.confirmBody : s.unsubBody) : s.linkInvalid}</p>
			{token ? (
				<button
					type="button"
					onClick={run}
					disabled={state === "submitting"}
					className="cta-store mt-6"
					style={{ border: "none", cursor: "pointer", fontSize: "15px", opacity: state === "submitting" ? 0.7 : 1 }}
				>
					{state === "submitting" ? s.submitting : confirm ? s.confirmButton : s.unsubButton}
				</button>
			) : null}
			{err ? (
				<p className="mt-4 text-[13px]" style={{ color: "var(--oc-orange-pressed)" }} role="alert">
					{err}
				</p>
			) : null}
		</>
	);
}
