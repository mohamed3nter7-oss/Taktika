import { DEFAULT_MINIMUM_AGE, type RoleConfig } from "./types";

/* ===========================================================================
 * COACH.
 *
 * Every bound below is copied from backend/src/profiles/dto/coach-profile.dto.ts
 * and backend/src/auth/auth.logic.ts. Nothing here comes from the PRD.
 *
 * Only `coachType` is required: it carries a bare @IsEnum with no @IsOptional(),
 * while the other three are @IsOptional(). That matches the brief for once —
 * unlike PLAYER, where the DTO required three fields the brief listed as one.
 * =========================================================================== */

export const coachConfig: RoleConfig = {
  role: "COACH",

  /** MINIMUM_AGE_DEFAULT — 18 for every role except PLAYER. Never a literal. */
  minimumAge: DEFAULT_MINIMUM_AGE,

  /** ROLE_DTO_KEY[COACH] — the body is `{ coach: { ... } }`. */
  dtoKey: "coach",

  i18nNamespace: "roles.coach",

  /** Whistle. */
  iconPaths: [
    "M9 10.5a4.5 4.5 0 1 0 4.5 4.5",
    "M13.5 15H21a1.5 1.5 0 0 0 0-3h-7.5",
    "M13.5 12V9a2 2 0 0 1 2-2h1",
  ],

  requiredFields: [
    {
      name: "coachType",
      kind: "enum-chips",
      optionsKey: "coachTypes",
      i18nKey: "coachType",
    },
  ],

  optionalFields: [
    {
      name: "yearsExperience",
      kind: "number",
      min: 0,
      max: 60,
      i18nKey: "yearsExperience",
    },
    {
      // @IsString() @MaxLength(20) — free text like "4-2-3-1", not an enum.
      // There is no formation list on the backend to validate against.
      name: "preferredFormation",
      kind: "text",
      maxLength: 20,
      i18nKey: "preferredFormation",
    },
    {
      name: "portfolioLink",
      kind: "url",
      maxLength: 500,
      i18nKey: "portfolioLink",
    },
  ],
};
