/* ===========================================================================
 * Age gate — mirrors backend/src/auth/auth.logic.ts exactly.
 *
 * The server is the authority (it rejects with 400 UNDERAGE regardless), but
 * the rule is stated and checked here so the user learns it before submitting
 * rather than after. Any drift between the two makes that promise a lie, so
 * this is a deliberate line-for-line mirror, not an approximation.
 * =========================================================================== */

/**
 * Full years elapsed, by calendar arithmetic in UTC.
 *
 * Never `elapsedMs / 365.25 days`: the fractional-year approach drifts across
 * leap years and silently rejects someone on their birthday. UTC because the
 * value is a plain calendar date — reading it locally shifts it by a day for
 * anyone east or west of UTC, and Egypt is UTC+2 or +3.
 */
export function calculateAge(dateOfBirth: Date, now: Date = new Date()): number {
  let age = now.getUTCFullYear() - dateOfBirth.getUTCFullYear();

  const monthDelta = now.getUTCMonth() - dateOfBirth.getUTCMonth();
  const dayDelta = now.getUTCDate() - dateOfBirth.getUTCDate();

  // Birthday has not come round yet this year.
  if (monthDelta < 0 || (monthDelta === 0 && dayDelta < 0)) {
    age -= 1;
  }

  return age;
}

/** Someone ON their birthday passes, same as the server. */
export function meetsMinimumAge(
  dateOfBirth: Date,
  minimumAge: number,
  now: Date = new Date(),
): boolean {
  return calculateAge(dateOfBirth, now) >= minimumAge;
}

/**
 * Parses an `<input type="date">` value ("1998-04-23") as UTC midnight, which
 * is how the backend's `@db.Date` column reads it. Returns null for anything
 * that is not a real calendar date — including "2025-02-30", which `Date`
 * would otherwise roll forward into March.
 */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }

  return parsed;
}

/**
 * The latest date of birth that still satisfies `minimumAge`, as an ISO string
 * for an input's `max` attribute — so the native picker cannot even offer an
 * underage date.
 */
export function maxDateOfBirth(
  minimumAge: number,
  now: Date = new Date(),
): string {
  const latest = new Date(
    Date.UTC(
      now.getUTCFullYear() - minimumAge,
      now.getUTCMonth(),
      now.getUTCDate(),
    ),
  );
  return latest.toISOString().slice(0, 10);
}
