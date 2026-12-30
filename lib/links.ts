/**
 * Stable external URLs that are also linked from other Sintrop properties.
 * These must not change — treat them as a public contract.
 */

const WHITEPAPER_BY_LOCALE: Record<string, string> = {
  en: "https://sintrop.com/assets/sintrop.pdf",
  pt: "https://sintrop.com/assets/sintrop-pt.pdf",
};

export function whitepaperUrl(locale: string): string {
  return WHITEPAPER_BY_LOCALE[locale] ?? WHITEPAPER_BY_LOCALE.en;
}

export const DISCORD_URL = "https://discord.gg/dAGBBFnTM7";
export const GITHUB_ORG_URL = "https://github.com/sintrop";

/** Published version of the Sintrop Core repository that holds the contracts linked in the site. */
export const CORE_REPO =
  "https://github.com/Sintrop/sintrop-core/tree/7522ea7240482542c9285d47ff71d2b15f134e71";
