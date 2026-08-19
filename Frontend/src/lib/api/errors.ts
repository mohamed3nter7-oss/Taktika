import { AxiosError } from "axios";
import type { ApiErrorEnvelope } from "@/types/api";

/* ===========================================================================
 * Error normalisation.
 *
 * Two rules drive every decision in this file:
 *
 * 1. `error.message` from the API is an English-only developer string and is
 *    NEVER rendered (PRD §9.12). The UI resolves the stable `error.code`
 *    through its own EN/AR dictionary, or Arabic users see English on every
 *    failed request.
 * 2. Field errors are derived FROM THE CODE, not by reading message text.
 *
 * The envelope has no field-keyed map — on VALIDATION_ERROR the backend sends a
 * flat array of class-validator strings. That case is handled in exactly one
 * place at the bottom of this file, and nowhere else in the app.
 * =========================================================================== */

/** Codes the app knows how to talk about — backend/src/common/errors/error-codes.ts. */
export const ERROR_CODES = [
  "VALIDATION_ERROR",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "RATE_LIMITED",
  "INTERNAL_ERROR",
  "INVALID_CREDENTIALS",
  "INVALID_REFRESH_TOKEN",
  "INVALID_VERIFICATION_TOKEN",
  "EMAIL_TAKEN",
  "EMAIL_NOT_VERIFIED",
  "EMAIL_ALREADY_VERIFIED",
  "ACCOUNT_SUSPENDED",
  "UNDERAGE",
  "PROFILE_INCOMPLETE",
  "ROLE_MISMATCH",
  "PROFILE_ALREADY_COMPLETED",
  "CLUB_ALREADY_MANAGED",
  "AFFILIATION_ALREADY_OPEN",
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

/** Synthesised locally — the network never delivered a response to read a code from. */
export const NETWORK_ERROR = "NETWORK_ERROR";
export const UNKNOWN_ERROR = "UNKNOWN_ERROR";

const KNOWN_CODES = new Set<string>(ERROR_CODES);

export interface ApiError {
  /** Stable machine code. Resolve to text with `errorMessageKey`. */
  code: string;
  status: number;
  /** Quotable in a support request; the backend logs the same id. */
  correlationId: string | null;
  /** Raw class-validator strings. Diagnostics only — never rendered. */
  details: string[];
  /** field name → error code, derived from `code`. */
  fieldErrors: Record<string, string>;
  /** Populated on 429 from the Retry-After header. */
  retryAfterSeconds: number | null;
}

/**
 * Which field a code belongs on. A code absent from this map is a form-level
 * error and renders as a banner — which is the correct default: attaching
 * INVALID_CREDENTIALS to the password field would tell an attacker the email
 * was right, and PRD §24.4 forbids rendering a field error as a toast anyway.
 */
const CODE_TO_FIELD: Partial<Record<ErrorCode, string>> = {
  EMAIL_TAKEN: "email",
  UNDERAGE: "dateOfBirth",
};

function isEnvelope(value: unknown): value is ApiErrorEnvelope {
  if (typeof value !== "object" || value === null) return false;
  const error = (value as { error?: unknown }).error;
  return (
    typeof error === "object" &&
    error !== null &&
    typeof (error as { code?: unknown }).code === "string"
  );
}

function parseRetryAfter(header: unknown): number | null {
  if (typeof header !== "string") return null;
  // RFC 7231 permits seconds or an HTTP date; the throttler sends seconds.
  const seconds = Number(header);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.ceil(seconds);
  const asDate = Date.parse(header);
  if (Number.isNaN(asDate)) return null;
  return Math.max(0, Math.ceil((asDate - Date.now()) / 1000));
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    const { response } = error;

    // Request left, nothing came back: offline, DNS, CORS, proxy down.
    if (!response) {
      return {
        code: NETWORK_ERROR,
        status: 0,
        correlationId: null,
        details: [],
        fieldErrors: {},
        retryAfterSeconds: null,
      };
    }

    const status = response.status;
    const correlationId =
      (response.headers?.["x-correlation-id"] as string | undefined) ?? null;
    const retryAfterSeconds = parseRetryAfter(response.headers?.["retry-after"]);

    if (isEnvelope(response.data)) {
      const { code, details, correlationId: bodyId } = response.data.error;
      const field = CODE_TO_FIELD[code as ErrorCode];

      return {
        code,
        status,
        correlationId: bodyId ?? correlationId,
        details: Array.isArray(details) ? details : [],
        fieldErrors: field ? { [field]: code } : {},
        retryAfterSeconds,
      };
    }

    // A non-envelope response body means something upstream of the exception
    // filter answered — a proxy 502, an HTML error page. Not a coding error to
    // paper over, but it must not crash a form.
    return {
      code: UNKNOWN_ERROR,
      status,
      correlationId,
      details: [],
      fieldErrors: {},
      retryAfterSeconds,
    };
  }

  return {
    code: UNKNOWN_ERROR,
    status: 0,
    correlationId: null,
    details: [],
    fieldErrors: {},
    retryAfterSeconds: null,
  };
}

/**
 * i18n key for an error code, falling back to a generic entry so an unmapped
 * code shows a sentence rather than a raw identifier.
 */
export function errorMessageKey(code: string): string {
  return KNOWN_CODES.has(code) ||
    code === NETWORK_ERROR ||
    code === UNKNOWN_ERROR
    ? code
    : UNKNOWN_ERROR;
}

/**
 * LAST RESORT for VALIDATION_ERROR only.
 *
 * The client schemas mirror the DTOs field for field, so a server-side
 * VALIDATION_ERROR means our validation has a gap — it should be unreachable in
 * normal use. When it does happen, silently showing only a banner leaves the
 * user hunting, so we make a best-effort attempt to point at the field.
 *
 * This is the ONLY place in the app that reads `details` text, and it is
 * confined to matching a leading property name against fields the form already
 * knows about. It never invents a field and never sources a message from the
 * string — the field still renders the generic VALIDATION_ERROR translation.
 */
export function fieldErrorsFromDetails(
  details: string[],
  knownFields: readonly string[],
): Record<string, string> {
  const known = new Set(knownFields);
  const result: Record<string, string> = {};

  for (const detail of details) {
    const [path] = detail.split(" ", 1);
    if (!path) continue;
    // "player.primaryPosition must be …" → "primaryPosition"
    const field = path.slice(path.lastIndexOf(".") + 1);
    if (known.has(field) && !result[field]) {
      result[field] = "VALIDATION_ERROR";
    }
  }

  return result;
}
