"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Spinner } from "@/components/ui/Spinner";
import { Link, useRouter } from "@/i18n/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { verifyEmail } from "@/lib/api/auth";
import { normalizeApiError } from "@/lib/api/errors";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

type State = "verifying" | "verified" | "already" | "expired" | "missing";

/**
 * The emailed verification link.
 *
 * The endpoint is a POST taking { token } in the body even though the user
 * arrives with ?token= in the URL, so this reads the query param and posts it.
 *
 * Four outcomes, and "already verified" is a SUCCESS: a second click on a link
 * that worked the first time is a user doing nothing wrong, and showing them a
 * red error for it would be a lie about the state of their account.
 *
 * On either success state the sign-in form appears inline, email prefilled from
 * the draft, so finishing signup never detours through a bare /login page.
 */
export function VerifyEmailScreen() {
  const t = useTranslations("auth.verifyEmail");
  const searchParams = useSearchParams();
  const router = useRouter();

  const submittedEmail = useRegistrationDraft((state) => state.submittedEmail);
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const resetDraft = useRegistrationDraft((state) => state.reset);

  const token = searchParams.get("token");
  const [state, setState] = useState<State>(token ? "verifying" : "missing");
  const attempted = useRef(false);

  useEffect(() => {
    if (!token || attempted.current) return;
    // The token is single-use: StrictMode's double-invoked effect would spend
    // it on the first call and report "expired" on the second.
    attempted.current = true;

    verifyEmail(token)
      .then(() => setState("verified"))
      .catch((error) => {
        const { code } = normalizeApiError(error);
        setState(
          code === "EMAIL_ALREADY_VERIFIED"
            ? "already"
            : code === "INVALID_VERIFICATION_TOKEN"
              ? "expired"
              : "expired",
        );
      });
  }, [token]);

  if (state === "verifying") {
    return (
      <div
        className="flex flex-col items-center gap-4 py-10 text-center"
        aria-live="polite"
      >
        <Spinner className="size-6 text-accent" />
        <p className="text-sm text-muted">{t("verifying")}</p>
      </div>
    );
  }

  if (state === "missing" || state === "expired") {
    const key = state === "missing" ? "missing" : "expired";
    return (
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-text">
            {t(`${key}Title`)}
          </h1>
          <p className="text-sm leading-relaxed text-muted">{t(`${key}Body`)}</p>
        </header>

        <div className="flex flex-col gap-3">
          <Link
            href="/register/verify"
            className="inline-flex min-h-(--tk-control-h) items-center justify-center rounded-md border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-hover"
          >
            {t("goToLogin")}
          </Link>
        </div>
      </div>
    );
  }

  const key = state === "verified" ? "success" : "already";

  return (
    <div className="flex flex-col gap-6">
      <Alert tone="success" title={t(`${key}Title`)}>
        {t(`${key}Body`)}
      </Alert>

      <header className="flex flex-col gap-2">
        <h1 className="text-xl font-semibold tracking-tight text-text">
          {t("continueTitle")}
        </h1>
        <p className="text-sm text-muted">{t("continueSubtitle")}</p>
      </header>

      <LoginForm
        // Only after hydration, or the prefilled value would differ between the
        // server-rendered markup and the first client paint.
        defaultEmail={hydrated ? (submittedEmail ?? "") : ""}
        key={hydrated ? "hydrated" : "initial"}
        submitLabel={t("submit")}
        submittingLabel={t("submitting")}
        onSuccess={(user) => {
          // A freshly verified account is PENDING_PROFILE, so this is the
          // ordinary path; ACTIVE only happens if they already finished.
          if (user.status === "PENDING_PROFILE") {
            router.replace("/register/profile");
            return;
          }
          resetDraft();
          router.replace("/feed");
        }}
      />
    </div>
  );
}
