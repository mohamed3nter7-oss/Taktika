"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils/cn";

const LABELS: Record<string, string> = {
  en: "English",
  ar: "العربية",
};

/**
 * Language switcher.
 *
 * Each language is written IN that language: a user who cannot read the current
 * UI has to be able to find their way out of it, and "Arabic" is no help to
 * someone who only reads Arabic.
 *
 * Links rather than a client-side locale setter, so the switch is a real
 * navigation — shareable, back-button-correct, and crawlable on the landing
 * page, which is the only indexable surface in v1.
 */
export function LocaleToggle({ className }: { className?: string }) {
  const active = useLocale();
  // usePathname() strips the locale prefix, so this is the same route in any
  // language.
  const pathname = usePathname();

  // The query string is read from the DOM rather than useSearchParams because
  // that hook opts the whole subtree into dynamic rendering, and this toggle
  // sits on the landing page — the one surface that must stay static for SEO.
  // Preserving it matters: without it, switching language on
  // /verify-email?token=… would drop the token and strand the user mid-signup.
  //
  // useSyncExternalStore rather than an effect because the location genuinely
  // IS an external store. The server snapshot is empty so the markup matches on
  // first paint, and the only thing that changes a query string is a navigation
  // — which re-renders this anyway. Hence the no-op subscribe.
  const search = useSyncExternalStore(
    subscribeToNothing,
    () => window.location.search,
    () => "",
  );

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      {routing.locales.map((locale) => {
        const current = locale === active;
        return (
          <Link
            key={locale}
            href={`${pathname}${search}`}
            locale={locale}
            lang={locale}
            aria-current={current ? "true" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full px-3 text-xs font-medium transition-colors",
              current
                ? "bg-accent-soft text-accent-text"
                : "text-muted hover:text-text",
            )}
          >
            {LABELS[locale] ?? locale}
          </Link>
        );
      })}
    </div>
  );
}

/** The location only changes by navigating, which remounts this component. */
function subscribeToNothing() {
  return () => {};
}
