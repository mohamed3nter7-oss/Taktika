import { z } from "zod";
import { meetsMinimumAge, parseIsoDate } from "./age";

/* ===========================================================================
 * Registration step 1 — mirrors backend/src/auth/dto/register.dto.ts.
 *
 * "Mirror" is literal. Where the DTO has no rule, neither does this: fullName
 * carries only a trim and a length there, so no character class is imposed here
 * either. Inventing a stricter client rule would reject names the server would
 * have accepted — and a name regex is exactly the kind of rule that rejects
 * real Arabic names, hyphenated surnames and apostrophes.
 *
 * Messages are i18n keys with the bound baked into the key rather than passed
 * as a param, because these bounds are fixed constants — unlike the role
 * fields, where one `validation.range` entry has to serve three fields.
 * =========================================================================== */

export const PASSWORD_MIN = 10;

/**
 * 72 BYTES — not characters, and deliberately narrower than the backend's
 * `@MaxLength(128)`.
 *
 * bcrypt silently truncates its input past 72 bytes. Everything the API accepts
 * above that is a tail that never reaches the hash: two different passwords
 * would authenticate the same account, and the user is told nothing. Accepting
 * 128 characters is worse than a lower cap, because it invites people to type a
 * long password and believe it is protecting them.
 *
 * The unit is what actually matters here. UTF-8 spends 2 bytes on an Arabic
 * letter and up to 4 on an emoji, so a character-based cap lands in a different
 * place for every script — 72 bytes is ~36 Arabic characters, which is the
 * primary market rather than an edge case.
 *
 * Applied when a password is CREATED (registration, reset). Login is
 * deliberately not capped: rejecting a stored password at sign-in would lock
 * someone out of their account rather than protect them.
 */
export const PASSWORD_MAX_BYTES = 72;

/** Roughly how many characters the byte cap allows in Arabic, for the UI hint. */
export const PASSWORD_MAX_ARABIC_CHARS = Math.floor(PASSWORD_MAX_BYTES / 2);

/** UTF-8 byte length — what bcrypt counts, and what `String.length` does not. */
export function passwordByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

/**
 * The params every password message takes. Passed as one object so the hint
 * that promises a limit and the error that enforces it can never quote
 * different numbers.
 */
export const PASSWORD_LIMITS = {
  min: PASSWORD_MIN,
  maxBytes: PASSWORD_MAX_BYTES,
  arabicChars: PASSWORD_MAX_ARABIC_CHARS,
} as const;

export const FULL_NAME_MIN = 2;
export const FULL_NAME_MAX = 100;
export const EMAIL_MAX = 255;
export const HEADLINE_MAX = 120;
export const BIO_MAX = 1000;

/**
 * The account step needs the role's age floor, which lives on the role config
 * — 12 for players, 18 for everyone else. Hence a factory: nothing here knows
 * a number, and the role-selection step that lands later changes nothing.
 */
export function buildAccountSchema(minimumAge: number) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, { error: "validation.required" })
      .max(EMAIL_MAX, { error: "validation.emailTooLong" })
      .pipe(z.email({ error: "validation.email" })),

    password: z
      .string()
      .min(PASSWORD_MIN, { error: "validation.passwordTooShort" })
      // Byte length, not .max(): a 40-character Arabic password is 80 bytes and
      // would lose its last 8 to bcrypt without either side complaining.
      .refine((value) => passwordByteLength(value) <= PASSWORD_MAX_BYTES, {
        error: "validation.passwordTooLong",
      }),

    fullName: z
      .string()
      .trim()
      .min(FULL_NAME_MIN, { error: "validation.fullNameTooShort" })
      .max(FULL_NAME_MAX, { error: "validation.fullNameTooLong" }),

    dateOfBirth: z
      .string()
      .min(1, { error: "validation.required" })
      .refine((value) => parseIsoDate(value) !== null, {
        error: "validation.date",
      })
      .refine(
        (value) => {
          const parsed = parseIsoDate(value);
          return parsed !== null && parsed.getTime() <= Date.now();
        },
        { error: "validation.dateInFuture" },
      )
      .refine(
        (value) => {
          const parsed = parseIsoDate(value);
          return parsed !== null && meetsMinimumAge(parsed, minimumAge);
        },
        // Resolved with { minimumAge } by the field, so one entry serves every role.
        { error: "validation.underage" },
      ),

    countryId: z
      .number({ error: "validation.required" })
      .int()
      .positive({ error: "validation.required" }),

    cityId: z
      .number({ error: "validation.required" })
      .int()
      .positive({ error: "validation.required" }),

    headline: z
      .string()
      .trim()
      .max(HEADLINE_MAX, { error: "validation.headlineTooLong" })
      .optional(),

    bio: z
      .string()
      .trim()
      .max(BIO_MAX, { error: "validation.bioTooLong" })
      .optional(),
  });
}

export type AccountValues = z.infer<ReturnType<typeof buildAccountSchema>>;

/** Field names for the VALIDATION_ERROR fallback in lib/api/errors.ts. */
export const ACCOUNT_FIELDS = [
  "email",
  "password",
  "fullName",
  "dateOfBirth",
  "countryId",
  "cityId",
  "headline",
  "bio",
] as const;
