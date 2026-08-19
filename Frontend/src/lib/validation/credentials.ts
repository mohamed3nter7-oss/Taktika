import { z } from "zod";
import {
  EMAIL_MAX,
  PASSWORD_MAX_BYTES,
  PASSWORD_MIN,
  passwordByteLength,
} from "./account";

/* ===========================================================================
 * Login, password recovery, and the advisory strength meter.
 * =========================================================================== */

/**
 * Login validates that a password was TYPED and nothing else — no format rule,
 * and deliberately no byte cap either.
 *
 * Both omissions are the same reasoning: a sign-in form that rejects a password
 * for failing a current creation rule locks out whoever set theirs under an
 * older one, and tells an attacker the rules while doing it. Creation rules
 * belong on the screens that create.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: "validation.required" })
    .max(EMAIL_MAX, { error: "validation.emailTooLong" })
    .pipe(z.email({ error: "validation.email" })),
  password: z.string().min(1, { error: "validation.required" }),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: "validation.required" })
    .max(EMAIL_MAX, { error: "validation.emailTooLong" })
    .pipe(z.email({ error: "validation.email" })),
});

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

/** Creates a password, so it carries the same byte cap as registration. */
export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(PASSWORD_MIN, { error: "validation.passwordTooShort" })
    .refine((value) => passwordByteLength(value) <= PASSWORD_MAX_BYTES, {
      error: "validation.passwordTooLong",
    }),
});

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

/* ---------------------------------------------------------------------------
 * Strength meter — ADVISORY ONLY.
 *
 * The backend enforces length and nothing else, so this must never block a
 * submit: refusing a password the server would accept is a rule the user
 * cannot discover from the API and cannot appeal. It tells them how they are
 * doing; the schema decides what is allowed.
 * ------------------------------------------------------------------------- */

export type PasswordStrength = "empty" | "weak" | "fair" | "good" | "strong";

export interface PasswordAssessment {
  strength: PasswordStrength;
  /** 0–4, for the meter's filled segment count. */
  score: number;
  meetsLength: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
}

export function assessPassword(password: string): PasswordAssessment {
  const meetsLength = password.length >= PASSWORD_MIN;
  const hasLetter = /\p{L}/u.test(password);
  const hasNumber = /\p{Nd}/u.test(password);
  const hasSymbol = /[^\p{L}\p{Nd}]/u.test(password);

  if (password.length === 0) {
    return {
      strength: "empty",
      score: 0,
      meetsLength,
      hasLetter,
      hasNumber,
      hasSymbol,
    };
  }

  let score = 0;
  if (meetsLength) score += 1;
  if (password.length >= 14) score += 1;
  if (hasLetter && hasNumber) score += 1;
  if (hasSymbol) score += 1;

  // Below the hard floor the meter never reads above "weak", so the bar and the
  // blocking rule never disagree about whether a password is acceptable.
  if (!meetsLength) {
    return { strength: "weak", score: 1, meetsLength, hasLetter, hasNumber, hasSymbol };
  }

  const strength: PasswordStrength =
    score >= 4 ? "strong" : score === 3 ? "good" : score === 2 ? "fair" : "weak";

  return { strength, score: Math.max(score, 1), meetsLength, hasLetter, hasNumber, hasSymbol };
}
