/**
 * Password recovery and verification resend are built end to end on the
 * frontend, but backend/src has no /auth/forgot-password,
 * /auth/reset-password or /auth/resend-verification route yet.
 *
 * While this is off, the entry points are hidden and the resend button is
 * disabled with an explanation, so nothing in the UI leads to a 404. Turning it
 * on the day those endpoints ship is a one-line env change, not a code change.
 */
export const passwordRecoveryEnabled =
  process.env.NEXT_PUBLIC_PASSWORD_RECOVERY === "on";
