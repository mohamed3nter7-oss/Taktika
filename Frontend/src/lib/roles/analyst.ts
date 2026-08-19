import { DEFAULT_MINIMUM_AGE, type RoleConfig } from "./types";

/* ===========================================================================
 * ANALYST.
 *
 * Every bound below is copied from backend/src/profiles/dto/analyst-profile.dto.ts
 * and backend/src/auth/auth.logic.ts. Nothing here comes from the PRD.
 *
 * `toolsUsed` is the field to be careful with. It READS like a multi-select —
 * the DTO's own example is 'Wyscout, Python, Tableau' — but it is declared
 * @IsString() @MaxLength(300), and the column is a single text field. There is
 * no tools enum on /reference/positions to populate a picker from, and sending
 * an array would be a 400 under the global forbidNonWhitelisted pipe. So it is
 * one `text` field, and the comma-separated convention lives in the hint.
 * =========================================================================== */

export const analystConfig: RoleConfig = {
  role: "ANALYST",

  /** MINIMUM_AGE_DEFAULT — 18 for every role except PLAYER. Never a literal. */
  minimumAge: DEFAULT_MINIMUM_AGE,

  /** ROLE_DTO_KEY[ANALYST] — the body is `{ analyst: { ... } }`. */
  dtoKey: "analyst",

  i18nNamespace: "roles.analyst",

  /** Bar chart on an axis. */
  iconPaths: [
    "M4 4v15a1 1 0 0 0 1 1h15",
    "M8 16v-4",
    "M12.5 16V8",
    "M17 16v-6",
  ],

  requiredFields: [
    {
      name: "analystType",
      kind: "enum-chips",
      optionsKey: "analystTypes",
      i18nKey: "analystType",
    },
  ],

  optionalFields: [
    {
      name: "toolsUsed",
      kind: "text",
      maxLength: 300,
      i18nKey: "toolsUsed",
    },
    {
      name: "yearsExperience",
      kind: "number",
      min: 0,
      max: 60,
      i18nKey: "yearsExperience",
    },
    {
      name: "portfolioLink",
      kind: "url",
      maxLength: 500,
      i18nKey: "portfolioLink",
    },
  ],
};
