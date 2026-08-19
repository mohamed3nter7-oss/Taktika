"use client";

import { useCallback, useEffect, useState } from "react";
import type { Path, UseFormSetError } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import {
  errorMessageKey,
  fieldErrorsFromDetails,
  normalizeApiError,
  type ApiError,
} from "@/lib/api/errors";

/**
 * Turns a failed request into form state.
 *
 * Field placement comes from the error CODE (lib/api/errors.ts owns that map),
 * so nothing here reads message text. The one exception is a bare
 * VALIDATION_ERROR, which the envelope cannot attribute to a field — that falls
 * through to a single contained parser and, failing that, to the banner.
 *
 * Returns the normalised error so the caller can render a banner and react to
 * specific codes (an unverified account routes to the verify screen; a taken
 * email offers a sign-in link).
 */
export function useApiFormError<T extends FieldValues>(
  setError: UseFormSetError<T>,
  knownFields: readonly string[],
) {
  const [apiError, setApiError] = useState<ApiError | null>(null);

  const handle = useCallback(
    (error: unknown): ApiError => {
      const normalized = normalizeApiError(error);

      let fieldErrors = normalized.fieldErrors;

      // Our schemas mirror the DTOs, so this should be unreachable. When it is
      // not, pointing at the field beats leaving the user to hunt for it.
      if (
        normalized.code === "VALIDATION_ERROR" &&
        Object.keys(fieldErrors).length === 0
      ) {
        fieldErrors = fieldErrorsFromDetails(normalized.details, knownFields);
      }

      for (const [field, code] of Object.entries(fieldErrors)) {
        setError(field as Path<T>, {
          type: "server",
          // The i18n key, resolved like any other message. `errors.` prefixed
          // because these are backend codes, not client validation rules, and
          // routed through errorMessageKey so an unrecognised code falls back
          // to the generic entry rather than rendering a missing key.
          message: `errors.${errorMessageKey(code)}`,
        });
      }

      setApiError({ ...normalized, fieldErrors });
      return { ...normalized, fieldErrors };
    },
    [setError, knownFields],
  );

  const clear = useCallback(() => setApiError(null), []);

  return { apiError, handle, clear, hasFieldError: hasFieldError(apiError) };
}

function hasFieldError(error: ApiError | null): boolean {
  return error !== null && Object.keys(error.fieldErrors).length > 0;
}

/**
 * Counts a 429's Retry-After down to zero, so "try again later" becomes a
 * number the user can actually wait out instead of a guess.
 */
export function useRetryCountdown(seconds: number | null): number | null {
  const [remaining, setRemaining] = useState<number | null>(seconds);
  const [lastInput, setLastInput] = useState<number | null>(seconds);

  // Adjusting during render rather than in an effect: React re-runs this
  // component immediately with the new value instead of painting the stale
  // countdown for a frame first.
  if (lastInput !== seconds) {
    setLastInput(seconds);
    setRemaining(seconds);
  }

  useEffect(() => {
    if (remaining === null || remaining <= 0) return;
    const timer = setInterval(
      () => setRemaining((value) => (value === null ? null : value - 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [remaining]);

  return remaining !== null && remaining > 0 ? remaining : null;
}
