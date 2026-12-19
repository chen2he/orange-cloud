import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ManageSubscription from "@/components/ManageSubscription";
import { getNotice } from "@/lib/notice/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params;
	return {
		title: `${getNotice(locale).formH} — Orange Cloud`,
		robots: { index: false },
		referrer: "no-referrer", // 地址里带 token，不随 Referer 外泄
	};
}

export default async function ManagePage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	setRequestLocale(locale);
	const n = getNotice(locale);

	return (
		<div className="theme-light sky-band band-dawn dawn-glow flex min-h-screen flex-col overflow-x-clip">
			<SiteHeader />
			<main className="relative mx-auto w-full max-w-[560px] flex-1 px-6 pb-20 pt-32">
				<div className="glass r-island p-8">
					<Suspense>
						<ManageSubscription
							s={{
								confirmTitle: n.confirmTitle,
								confirmBody: n.confirmBody,
								confirmButton: n.confirmButton,
								confirmedTitle: n.confirmedTitle,
								unsubTitle: n.unsubTitle,
								unsubBody: n.unsubBody,
								unsubButton: n.unsubButton,
								unsubbedTitle: n.unsubbedTitle,
								submitting: n.submitting,
								linkInvalid: n.linkInvalid,
								errGeneric: n.errGeneric,
							}}
						/>
					</Suspense>
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}
