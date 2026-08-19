"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { roleConfig } from "@/lib/roles/role-config";
import { cn } from "@/lib/utils/cn";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/* ===========================================================================
 * The wizard shell.
 *
 * Owns the step model, the progress indicator and the page chrome. The five
 * step routes are presentational children — no step renders its own heading
 * frame, its own progress, or its own layout, so none of them can drift.
 *
 * The step order below is the backend's, not the brief's. Verification sits
 * between the account and the profile because login returns 403
 * EMAIL_NOT_VERIFIED until the address is confirmed, and profile completion
 * needs a bearer token. There is no arrangement in which the profile step can
 * come first.
 *
 * Account and identity are two screens but ONE POST /auth/register: the account
 * step buffers, the identity step submits. Splitting them is a UI decision, not
 * a protocol one — an abandoned signup still leaves nothing on the server.
 * =========================================================================== */

const STEPS = [
  { path: "/register", key: "role" },
  { path: "/register/account", key: "account" },
  { path: "/register/identity", key: "identity" },
  { path: "/register/verify", key: "verify" },
  { path: "/register/profile", key: "profile" },
] as const;

/** The step whose name comes from the chosen role rather than a shared string. */
const ROLE_NAMED_STEP = "profile";

export function RegistrationWizard({ children }: { children: React.ReactNode }) {
  const t = useTranslations("auth.register");
  const roleLabel = useTranslations();
  const pathname = usePathname();

  const role = useRegistrationDraft((state) => state.draft.role);
  const clearPassword = useRegistrationDraft((state) => state.clearPassword);

  // Belt and braces. In-memory state dies with the page anyway, so this changes
  // nothing about persistence — it just means the password is gone the moment
  // the tab is hidden or closed rather than lingering until the heap is
  // reclaimed. pagehide rather than beforeunload: beforeunload does not fire
  // reliably on mobile Safari, which is a lot of this audience.
  useEffect(() => {
    const drop = () => clearPassword();
    window.addEventListener("pagehide", drop);
    return () => window.removeEventListener("pagehide", drop);
  }, [clearPassword]);

  // Longest match wins, so /register/account is not read as /register.
  const index = STEPS.reduce(
    (best, step, i) =>
      pathname === step.path || pathname.startsWith(`${step.path}/`)
        ? i
        : best,
    0,
  );
  const current = index + 1;
  const total = STEPS.length;

  // The profile step is named by the role, and the whole string comes from the
  // role's own namespace rather than interpolating a role name into a shared
  // sentence: Arabic forms this as a possessive construction where the noun
  // takes a definite article, so "{role} details" cannot be assembled from
  // parts without producing ungrammatical Arabic. Falls back to the neutral
  // string when no role has been chosen yet.
  const stepKey = STEPS[index].key;
  const config = role ? roleConfig[role] : undefined;
  const stepName =
    stepKey === ROLE_NAMED_STEP && config
      ? roleLabel(`${config.i18nNamespace}.stepLabel`)
      : t(`steps.${stepKey}`);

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
