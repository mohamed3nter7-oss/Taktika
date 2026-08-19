"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

/* ===========================================================================
 * The wizard shell.
 *
 * Owns the step model, the progress indicator and the page chrome. The three
 * step routes are presentational children — no step renders its own heading
 * frame, its own progress, or its own layout, so none of them can drift.
 *
 * The step order below is the backend's, not the brief's. Verification sits
 * between the account and the profile because login returns 403
 * EMAIL_NOT_VERIFIED until the address is confirmed, and profile completion
 * needs a bearer token. There is no arrangement in which the profile step can
 * come first.
 * =========================================================================== */

const STEPS = [
  { path: "/register", key: "account" },
  { path: "/register/verify", key: "verify" },
  { path: "/register/profile", key: "profile" },
] as const;

export function RegistrationWizard({ children }: { children: React.ReactNode }) {
  const t = useTranslations("auth.register");
  const pathname = usePathname();

  // Longest match wins, so /register/profile is not read as /register.
  const index = STEPS.reduce(
    (best, step, i) =>
      pathname === step.path || pathname.startsWith(`${step.path}/`)
        ? i
        : best,
    0,
  );
  const current = index + 1;
  const total = STEPS.length;
  const stepName = t(`steps.${STEPS[index].key}`);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            {t("stepLabel", { current, total })}
          </p>
          <p className="text-xs text-faint">{stepName}</p>
        </div>

        {/* The bar is decorative; the sentence below it is what gets announced,
          * so progress is not communicated by colour and width alone. */}
        <ol aria-hidden="true" className="flex gap-1.5">
          {STEPS.map((step, i) => (
            <li
              key={step.path}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                i <= index ? "bg-accent" : "bg-border",
              )}
            />
          ))}
        </ol>

        <p aria-live="polite" className="sr-only">
          {t("stepProgress", { current, total, name: stepName })}
        </p>
      </div>

      {children}
    </div>
  );
}
