import { defineRouting } from "next-intl/routing";

/**
 * Bilingual EN/AR is v1 scope, not a later addition (PRD §9.12).
 *
 * `localePrefix: "as-needed"` keeps English on the URLs the PRD §13.3 route
 * table specifies (`/feed`, `/u/[id]`) and prefixes Arabic only (`/ar/feed`).
 * Consequence: `/en/...` permanently redirects to the unprefixed path — there
 * is exactly one canonical URL per page per locale, which is what keeps
 * profile links (the most-shared artefact on the platform) stable.
 */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});
