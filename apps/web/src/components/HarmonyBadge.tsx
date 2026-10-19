export const APPGALLERY_URL = "https://appgallery.huawei.com/app/detail?id=ltd.zhe.orange_cloud";

/** User-provided AppGallery badges: black for light surfaces, white for dark surfaces. */
export default function HarmonyBadge({
	locale,
	variant = "black",
	className = "",
}: {
	locale: string;
	variant?: "black" | "white";
	className?: string;
}) {
	const chinese = locale.startsWith("zh");
	return (
		<a
			href={APPGALLERY_URL}
			className={`inline-block no-underline transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.97] ${className}`}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`/appgallery/${variant}.png`}
				alt={chinese ? "在华为应用市场下载鸿蒙版橙云" : "Get Orange Cloud for HarmonyOS on AppGallery"}
				style={{ height: "44px", width: "auto", display: "block" }}
			/>
		</a>
	);
}
