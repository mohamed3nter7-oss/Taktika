import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as localeParam } from "next/root-params";
import { routing } from "./routing";

/**
 * Resolved per request.
 *
 * The locale comes from `next/root-params` rather than the older
 * `requestLocale`/`setRequestLocale` pair, both of which are deprecated in
 * next-intl 4.13. `[locale]` sits above the root layout, which makes it a root
 * parameter readable from any Server Component — and, unlike `requestLocale`,
 * reading it does not force the route to render dynamically.
 *
 * The dynamic `import()` below is load-bearing for performance, not style: it
 * code-splits the message catalogues so a request ships only the active
 * locale's bundle, never both (PRD §9.12, protecting the 250 KB gzipped JS
 * budget in §21.1).
 */
export default getRequestConfig(async ({ locale: override }) => {
  // `override` is set only when a caller passes an explicit locale, e.g.
  // getTranslations({locale: "ar"}).
  const candidate = override ?? (await localeParam());
  const locale = hasLocale(routing.locales, candidate)
    ? candidate
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
