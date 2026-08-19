"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { resendVerification } from "@/lib/api/auth";
import { normalizeApiError } from "@/lib/api/errors";
import { passwordRecoveryEnabled } from "@/lib/features";
import { useRetryCountdown } from "@/components/forms/useApiFormError";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

const RESEND_COOLDOWN_SECONDS = 60;

/**
 * Step 2 — verify your email.
 *
 * A dead end by design, and the honest shape of the backend: POST /auth/register
 * issues no token, and login answers 403 EMAIL_NOT_VERIFIED until the address is
 * confirmed. So there is no session here, nothing to fetch, and no way forward
 * except the link in the inbox.
 *
 * The resend button is written against POST /auth/resend-verification, which
 * does not exist yet. Rather than render a button that 404s, the flag disables
 * it with an explanation.
 */
export default function VerifyStepPage() {
  const t = useTranslations("auth.register.verify");

  const submittedEmail = useRegistrationDraft((state) => state.submittedEmail);
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const reset = useRegistrationDraft((state) => state.reset);

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [capped, setCapped] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState<number | null>(null);
  const cooldown = useRetryCountdown(cooldownSeconds);

  async function onResend() {
    if (!submittedEmail) return;
    setSending(true);
    setSent(false);

    try {
      await resendVerification(submittedEmail);
      setSent(true);
      setCooldownSeconds(RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      const normalized = normalizeApiError(error);
      // 3 per hour per account. Say so plainly rather than showing a generic
      // rate-limit message the user cannot act on.
      if (normalized.code === "RATE_LIMITED") {
        setCapped(true);
        setCooldownSeconds(normalized.retryAfterSeconds);
      } else {
        setCapped(true);
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          {/* Before hydration the draft is unread, so the generic copy is the
            * only true statement. It is also what a fresh tab correctly shows. */}
          {/* `email` is a VALUE and `addr` is a TAG, and next-intl tells them
            * apart by type alone: any function argument is treated as a tag
            * handler. Passing a function for the `{email}` placeholder puts the
            * function itself into the output and React throws "Functions are
            * not valid as a React child". The message has to carry
            * <addr>{email}</addr> for the styled span to have anything to wrap. */}
          {hydrated && submittedEmail
            ? t.rich("bodyWithEmail", {
                email: submittedEmail,
                addr: (chunks) => (
                  <span className="font-medium text-text">{chunks}</span>
                ),
              })
            : t("bodyWithoutEmail")}
        </p>
      </header>

      <Alert tone="info">{t("whyBlocking")}</Alert>

      {sent && <Alert tone="success">{t("resent")}</Alert>}
      {capped && <Alert tone="warning">{t("capped")}</Alert>}

      <div className="flex flex-col gap-3">
        {passwordRecoveryEnabled ? (
          <Button
            variant="secondary"
            onClick={onResend}
            loading={sending}
            disabled={!submittedEmail || cooldown !== null || capped}
            fullWidth
          >
            {sending
              ? t("resending")
              : cooldown !== null
                ? t("cooldown", { seconds: cooldown })
                : t("resend")}
          </Button>
        ) : (
          <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm text-muted">
            {t("unavailable")}
          </p>
        )}

        <p className="text-center text-sm text-muted">
          {t("wrongEmail")}{" "}
          <Link
            href="/register"
            onClick={() => reset()}
            className="text-accent-text underline-offset-4 hover:underline"
          >
            {t("startOver")}
          </Link>
        </p>
      </div>
    </div>
  );
}
