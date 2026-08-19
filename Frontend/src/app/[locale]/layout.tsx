import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { routing } from "@/i18n/routing";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "../globals.css";

/**
 * One CSS variable, two fonts, exactly one of them applied.
 *
 * Both are declared at module scope because next/font requires literal calls,
 * but only the active locale's className reaches the tree — so a reader of one
 * script never downloads the other's files. That is what keeps the initial
 * bundle inside the 250 KB budget while shipping a genuinely bilingual UI.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-locale",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-locale",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing.meta" });

  // The landing page is the only crawlable surface in v1, so this is the one
  // place metadata does real work rather than decorating a private route.
  return {
    title: {
      default: t("title"),
      template: `%s · ${locale === "ar" ? "تاكتيكا" : "Taktika"}`,
    },
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: locale === "ar" ? "تاكتيكا" : "Taktika",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    alternates: {
      canonical: locale === "ar" ? "/ar" : "/",
      languages: { en: "/", ar: "/ar" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params; // Next 16: params is async
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "common" });
  const isArabic = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`h-full antialiased ${isArabic ? cairo.variable : inter.variable}`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">
        {/* Off-screen until focused: the first Tab on any page skips the
          * header and lands on the content, which is the cheapest real win
          * for keyboard users. Every page provides the #main target. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
        >
          {t("skipToContent")}
        </a>

        <NextIntlClientProvider>
          <AuthProvider>{children}</AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
