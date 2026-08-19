import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleToggle } from "@/components/ui/LocaleToggle";

/* ===========================================================================
 * Landing sections.
 *
 * Server components with no client state: the landing page is the only surface
 * a crawler ever sees, so its content must exist in the HTML rather than
 * appear after hydration. The only client islands on the page are the language
 * toggle and the signed-in redirect.
 * =========================================================================== */

export function SiteHeader() {
  const t = useTranslations();

  return (
    <header className="border-b border-border/60">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-text"
        >
          {t("common.appName")}
        </Link>

        <div className="flex items-center gap-3">
          <LocaleToggle />
          <Link
            href="/login"
            className="hidden min-h-11 items-center rounded-md px-3 text-sm text-muted transition-colors hover:text-text sm:inline-flex"
          >
            {t("common.signIn")}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  const t = useTranslations("landing.hero");

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* Decorative only: a soft accent wash behind the headline. `left-1/2`
        * with a half-width translate centres it, which is the one case where a
        * physical property is also the direction-correct one — `start-1/2`
        * would flip to the right edge in Arabic and the translate would then
        * push it off-centre. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-full max-w-2xl -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-3xl px-5 py-20 text-center sm:py-28">
        <p className="text-xs font-medium uppercase tracking-widest text-accent-text">
          {t("eyebrow")}
        </p>

        <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
          {t("title")}
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
          {t("subtitle")}
        </p>

        <div className="mt-9 flex flex-col items-center gap-4">
          <Link
            href="/register"
            className="inline-flex min-h-(--tk-control-h) w-full max-w-xs items-center justify-center rounded-md bg-accent px-6 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            {t("cta")}
          </Link>

          <p className="text-sm text-muted">
            {t("secondaryPrompt")}{" "}
            <Link
              href="/login"
              className="text-accent-text underline-offset-4 hover:underline"
            >
              {t("secondaryCta")}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

const PROBLEMS = ["network", "unverifiable", "nohome"] as const;

export function ProblemSolution() {
  const t = useTranslations("landing.problem");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <h2 className="text-2xl font-semibold tracking-tight text-text">
        {t("title")}
      </h2>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {PROBLEMS.map((key) => (
          <article
            key={key}
            className="rounded-lg border border-border bg-surface p-6"
          >
            <h3 className="text-base font-medium text-text">
              {t(`items.${key}.title`)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t(`items.${key}.body`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const STEPS = ["profile", "share", "discovered"] as const;

export function HowItWorks() {
  const t = useTranslations("landing.how");

  return (
    <section className="border-y border-border/60 bg-bg-elevated">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h2>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {STEPS.map((key, index) => (
            <li key={key} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent-soft text-sm font-medium text-accent-text"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-medium text-text">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`steps.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const PROFILE_ITEMS = [
  "positions",
  "foot",
  "physicals",
  "clubs",
  "certifications",
  "portfolio",
] as const;

export function ProfilePreview() {
  const t = useTranslations("landing.profileFields");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <h2 className="text-2xl font-semibold tracking-tight text-text">
        {t("title")}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        {t("subtitle")}
      </p>

      <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROFILE_ITEMS.map((key) => (
          <div key={key} className="border-s-2 border-border ps-4">
            <dt className="text-sm font-medium text-text">
              {t(`items.${key}.title`)}
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              {t(`items.${key}.body`)}
            </dd>
          </div>
        ))}
      </dl>

      {/* Club history and certifications are career-module features added from
        * the profile later, so the copy must not imply signup collects them. */}
      <p className="mt-8 text-xs text-faint">{t("note")}</p>
    </section>
  );
}

export function RolesComing() {
  const t = useTranslations("landing.roles");

  return (
    <section className="border-y border-border/60 bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-medium text-text">{t("title")}</h2>
            <span className="rounded-full border border-warning/40 bg-warning-soft px-2.5 py-0.5 text-xs text-warning">
              {t("badge")}
            </span>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            {t("body")}
          </p>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const t = useTranslations("landing.footer");
  const common = useTranslations("common");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-text">
            {common("appName")}
          </p>
          <p className="mt-1 text-xs text-muted">{t("tagline")}</p>
        </div>

        <nav aria-label={common("appName")}>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
            {/* Placeholders: the routes do not exist yet, and a link to a 404
              * is worse than a disabled-looking one. */}
            <li>{t("about")}</li>
            <li>{t("privacy")}</li>
            <li>{t("terms")}</li>
            <li className="text-faint">
              © {year} {common("appName")}. {t("rights")}
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
