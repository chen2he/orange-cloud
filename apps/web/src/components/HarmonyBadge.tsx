export const APPGALLERY_URL = "https://appgallery.huawei.com/app/detail?id=ltd.zhe.orange_cloud";

/** HarmonyOS AppGallery entry. The text badge avoids using an unofficial store logo. */
export default function HarmonyBadge({ locale, className = "" }: { locale: string; className?: string }) {
	const chinese = locale.startsWith("zh");
	return (
		<a
			href={APPGALLERY_URL}
			aria-label={chinese ? "在华为应用市场下载鸿蒙版橙云" : "Get Orange Cloud for HarmonyOS on AppGallery"}
			className={`inline-flex h-[44px] items-center gap-2.5 rounded-[8px] bg-black px-3.5 no-underline transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.97] ${className}`}
		>
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<rect x="5" y="2" width="14" height="20" rx="3" />
				<path d="M10 18h4" />
			</svg>
			<span className="flex flex-col leading-none">
				<span className="text-[9px] font-medium tracking-wide text-white/85">HarmonyOS</span>
				<span className="mt-1 text-[16px] font-semibold leading-none text-white">AppGallery</span>
			</span>
		</a>
	);
}
