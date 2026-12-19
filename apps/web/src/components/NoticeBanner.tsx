import { Link } from "@/i18n/navigation";
import { getNotice } from "@/lib/notice/content";

/** 全站顶部公告条（正常文档流，各页面的绝对定位顶栏自然下移）。 */
export default function NoticeBanner({ locale }: { locale: string }) {
	const n = getNotice(locale);
	return (
		<aside className="px-6 py-3 text-center text-[14px] leading-relaxed" style={{ background: "#1c1c1e", color: "#fff" }}>
			{n.banner}{" "}
			<Link href="/notice" className="font-semibold underline underline-offset-2" style={{ color: "#ffb774" }}>
				{n.bannerCta}
			</Link>
		</aside>
	);
}
