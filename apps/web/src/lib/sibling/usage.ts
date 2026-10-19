import { routing, type AppLocale } from "../../i18n/routing";

/** usAge's public locale routes; use the closest available locale for regional variants. */
export const USAGE_URL: Record<AppLocale, string> = {
	en: "https://tryusage.app/",
	"zh-Hans": "https://tryusage.app/zh-Hans",
	"zh-Hant": "https://tryusage.app/zh-Hant",
	"zh-HK": "https://tryusage.app/zh-Hant",
	ja: "https://tryusage.app/ja",
	"es-MX": "https://tryusage.app/es",
	ko: "https://tryusage.app/ko",
	"pt-BR": "https://tryusage.app/pt",
	"pt-PT": "https://tryusage.app/pt",
	de: "https://tryusage.app/de",
	fr: "https://tryusage.app/fr",
	ar: "https://tryusage.app/ar",
	tr: "https://tryusage.app/tr",
};

export function usageUrl(locale: string): string {
	return USAGE_URL[locale as AppLocale] ?? USAGE_URL[routing.defaultLocale];
}
