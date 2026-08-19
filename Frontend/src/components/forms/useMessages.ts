"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";

type Params = Record<string, string | number>;

/**
 * Resolves a validation message.
 *
 * Zod schemas carry i18n KEYS as their messages, not English, so a rule stated
 * once in lib/validation or lib/roles renders correctly in both languages.
 * Params are supplied by the caller from the field's own spec, which is why one
 * `validation.range` entry can serve height, weight and shirt number.
 */
export function useValidationMessage() {
  const t = useTranslations();

  return useCallback(
    (key: string | undefined, params?: Params): string | undefined =>
      key ? t(key, params) : undefined,
    [t],
  );
}

/**
 * Resolves a backend error code through the client dictionary.
 *
 * `error.message` from the API is an English-only developer string and is never
 * rendered (PRD §9.12) — this is the only path from a failed request to text on
 * screen.
 */
export function useErrorMessage() {
  const t = useTranslations("errors");

  return useCallback(
    (code: string, params?: Params): string => t(code, params),
    [t],
  );
}
