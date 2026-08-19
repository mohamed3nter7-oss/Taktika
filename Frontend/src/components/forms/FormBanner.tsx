"use client";

import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { errorMessageKey, type ApiError } from "@/lib/api/errors";
import { useRetryCountdown } from "./useApiFormError";

/**
 * Form-level error banner.
 *
 * Renders nothing when the error already landed on a field — a message shown
 * twice reads as two problems. Field errors render inline against their field;
 * only what has nowhere else to go appears here (PRD §24.4).
 *
 * The correlation id is shown quietly on server faults so a user reporting "it
 * broke" can quote the same id the backend logged.
 */
export function FormBanner({ error }: { error: ApiError | null }) {
  const t = useTranslations("errors");
  const countdown = useRetryCountdown(error?.retryAfterSeconds ?? null);

  if (!error) return null;
  if (Object.keys(error.fieldErrors).length > 0) return null;

  // errorMessageKey, not error.code: a code the backend adds before this
  // dictionary catches up would otherwise render a missing-key error instead of
  // a sentence. Unknown codes degrade to the generic entry.
  const message =
    error.code === "RATE_LIMITED" && countdown !== null
      ? t("RATE_LIMITED_COUNTDOWN", { seconds: countdown })
      : t(errorMessageKey(error.code));

  return (
    <Alert tone="error">
      <p>{message}</p>
      {error.status >= 500 && error.correlationId && (
        <p className="mt-1 text-xs opacity-80">
          {t("correlation", { id: error.correlationId })}
        </p>
      )}
    </Alert>
  );
}
