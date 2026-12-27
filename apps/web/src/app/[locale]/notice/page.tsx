import type { Metadata } from "next";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LaunchSignupForm from "@/components/LaunchSignupForm";
import { getNotice } from "@/lib/notice/content";
import { SUPPORT_EMAIL, c0nsoleUrl, localeUrl } from "@/lib/site/urls";

const APPLE_REFUND_URL = "https://reportaproblem.apple.com/";
const PLAY_REFUND_URL = "https://support.google.com/googleplay/answer/15574897";
const PROOF_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Orange Cloud — proof of purchase")}`;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params;
	const n = getNotice(locale);
	return {
		title: n.title,
		description: n.lead,
		alternates: {
			canonical: localeUrl(locale, "/notice"),
			languages: {
				...Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, "/notice")])),
				"x-default": localeUrl(routing.defaultLocale, "/notice"),
			},
		},
	};
}

function Card({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="glass r-island mt-5 px-7 py-7 sm:px-9">
			<h2 className="f-display text-[22px] font-bold t-primary">{title}</h2>
			{children}
		</section>
	);
}

const body = "mt-3 text-[15px] leading-relaxed t-secondary";

function Channel({ name, text, href, link }: { name: string; text: string; href?: string; link?: string }) {
	return (
		<div className="mt-6 pt-6" style={{ borderTop: "0.5px solid var(--divider)" }}>
			<h3 className="text-[16px] font-semibold t-primary">{name}</h3>
			<p className="mt-2 text-[15px] leading-relaxed t-secondary">{text}</p>
			{href ? (
				<a
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					className="mt-3 inline-block text-[15px] font-semibold underline underline-offset-2"
					style={{ color: "var(--oc-orange-pressed)" }}
				>
					{link}
				</a>
			) : null}
		</div>
	);
}

export default async function NoticePage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const n = getNotice(locale);

	return (
		<div className="theme-light sky-band band-dawn dawn-glow flex min-h-screen flex-col overflow-x-clip">
			<SiteHeader />
			<main className="relative mx-auto w-full max-w-[760px] flex-1 px-6 pb-20 pt-28">
				<h1 className="f-display text-[30px] font-bold leading-tight t-primary sm:text-[36px]">{n.title}</h1>
				<p className="mt-4 text-[16px] leading-relaxed t-secondary">{n.lead}</p>

				<div className="mt-8">
					<Card title={n.whatH}>
						<p className={body}>{n.whatApple}</p>
						<p className={body}>{n.whatGoogle}</p>
					</Card>
					<Card title={n.refundH}>
						<p className={body}>{n.refundIntro}</p>
						<Channel name="App Store" text={n.appleP} href={APPLE_REFUND_URL} link={n.appleLink} />
						<Channel name="Google Play" text={n.playP} href={PLAY_REFUND_URL} link={n.playLink} />
						<Channel name={n.webH} text={n.webP} />
						<Channel name="HarmonyOS" text={n.harmonyP} />
					</Card>
					<Card title={n.nextH}>
						<p className={body}>{n.nextP}</p>
						<p className="mt-3 text-[15px]">
							<a
								href={c0nsoleUrl(locale)}
								target="_blank"
								rel="noopener noreferrer"
								className="font-semibold underline underline-offset-2"
								style={{ color: "var(--oc-orange-pressed)" }}
							>
								{n.c0Link}
							</a>
						</p>
						<p className={body}>{n.nextPaid}</p>
						<p className="mt-3 text-[15px]">
							<a href={PROOF_MAILTO} className="font-semibold underline underline-offset-2" style={{ color: "var(--oc-orange-pressed)" }}>
								{n.nextPaidLink}
							</a>{" "}
							<bdi className="t-secondary">({SUPPORT_EMAIL})</bdi>
						</p>
						<p className={body}>{n.nextSorry}</p>
					</Card>
					<section id="signup" className="glass r-island mt-5 px-7 py-7 sm:px-9">
						<LaunchSignupForm
							locale={locale}
							s={{
								formH: n.formH,
								formP: n.formP,
								emailLabel: n.emailLabel,
								submit: n.submit,
								submitting: n.submitting,
								okTitle: n.okTitle,
								okBody: n.okBody,
								errEmail: n.errEmail,
								errGeneric: n.errGeneric,
							}}
						/>
					</section>
				</div>

				<p className="mt-6 text-[14px]">
					<Link href="/contact" className="link-quiet underline underline-offset-2">
						{n.contact}
					</Link>
				</p>
				<p className="mt-2 text-[13px] t-tertiary">{n.updated}</p>
			</main>
			<SiteFooter />
		</div>
	);
}
