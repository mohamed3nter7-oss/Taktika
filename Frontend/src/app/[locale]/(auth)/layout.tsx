import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleToggle } from "@/components/ui/LocaleToggle";

/**
 * Shell for every auth surface: login, recovery and all three wizard steps.
 *
 * The language toggle is here rather than only on the landing page because
 * this is where someone is most likely to discover the UI is in the wrong
 * language — mid-form, with data already typed. Switching is a navigation that
 * preserves the query string, so a verification link survives it.
 */
export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations();

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border/60">
        <div className="mx-auto flex w-full max-w-lg items-center justify-between gap-4 px-5 py-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight text-text"
          >
            {t("common.appName")}
          </Link>
          <LocaleToggle />
        </div>
      </header>

      <main
        id="main"
        className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-10"
      >
        {children}
      </main>

      <footer className="px-5 py-6 text-center">
        <Link
          href="/"
          className="text-xs text-faint underline-offset-4 hover:text-muted hover:underline"
        >
          {t("auth.shell.backToHome")}
        </Link>
      </footer>
    </div>
  );
}
