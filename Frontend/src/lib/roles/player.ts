import type { RoleConfig } from "./types";

/* ===========================================================================
 * PLAYER.
 *
 * Every bound below is copied from backend/src/profiles/dto/player-profile.dto.ts
 * and backend/src/auth/auth.logic.ts. Adding COACH later is a sibling file plus
 * one line in role-config.ts — no component changes.
 *
 * Note which fields sit in `requiredFields`: the brief expected only
 * primaryPosition, but preferredFoot and leagueLevel carry a bare @IsEnum with
 * no @IsOptional() on the DTO, so omitting either is a 400. They are required
 * here because they are required there.
 * =========================================================================== */

export const playerConfig: RoleConfig = {
  role: "PLAYER",

  /** MINIMUM_AGE_PLAYER. Youth academy players are a deliberate segment (PRD Q-1). */
  minimumAge: 12,

  /** ROLE_DTO_KEY[PLAYER] — the body is `{ player: { ... } }`. */
  dtoKey: "player",

  i18nNamespace: "roles.player",

  /** Football. */
  iconPaths: [
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
    "M12 8.5 8.2 11.2l1.45 4.3h4.7l1.45-4.3L12 8.5Z",
  ],

  requiredFields: [
    {
      name: "primaryPosition",
      kind: "enum-chips",
      optionsKey: "playerPositions",
      i18nKey: "primaryPosition",
    },
    {
      name: "preferredFoot",
      kind: "enum-chips",
      optionsKey: "preferredFeet",
      i18nKey: "preferredFoot",
    },
    {
      name: "leagueLevel",
      kind: "enum-select",
      optionsKey: "leagueLevels",
      i18nKey: "leagueLevel",
    },
  ],

  optionalFields: [
    {
      name: "secondaryPosition",
      kind: "enum-select",
      optionsKey: "playerPositions",
      i18nKey: "secondaryPosition",
    },
    { name: "heightCm", kind: "number", min: 120, max: 230, i18nKey: "heightCm" },
    { name: "weightKg", kind: "number", min: 30, max: 150, i18nKey: "weightKg" },
    {
      name: "jerseyNumber",
      kind: "number",
      min: 1,
      max: 99,
      i18nKey: "jerseyNumber",
    },
    {
      name: "portfolioLink",
      kind: "url",
      maxLength: 500,
      i18nKey: "portfolioLink",
    },
  ],

  refinements: [
    {
      // Enforced server-side in ProfilesService, not by a decorator, so it
      // comes back as a plain VALIDATION_ERROR. Catching it here is what makes
      // it a field message instead of a banner.
      path: "secondaryPosition",
      messageKey: "validation.secondaryDiffersFromPrimary",
      test: (values) =>
        !values.secondaryPosition ||
        values.secondaryPosition !== values.primaryPosition,
    },
  ],
};
