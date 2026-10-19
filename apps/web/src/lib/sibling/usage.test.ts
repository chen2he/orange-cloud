import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { routing } from "../../i18n/routing";
import { USAGE_URL, usageUrl } from "./usage";

describe("usAge sibling link and copy", () => {
	it("maps every Orange Cloud locale to a published usAge route", () => {
		expect(Object.keys(USAGE_URL).sort()).toEqual([...routing.locales].sort());
		expect(USAGE_URL["zh-HK"]).toBe("https://tryusage.app/zh-Hant");
		expect(USAGE_URL["es-MX"]).toBe("https://tryusage.app/es");
		expect(USAGE_URL["pt-BR"]).toBe("https://tryusage.app/pt");
		expect(USAGE_URL["pt-PT"]).toBe("https://tryusage.app/pt");
		expect(usageUrl("unknown")).toBe(USAGE_URL[routing.defaultLocale]);
	});

	it("has a name, tagline, and description in every locale", () => {
		for (const locale of routing.locales) {
			const messages = JSON.parse(readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf-8"));
			expect(messages.usage.name).toBe("usAge");
			expect(messages.usage.tagline.trim()).toBeTruthy();
			expect(messages.usage.body.trim()).toBeTruthy();
		}
	});
});
