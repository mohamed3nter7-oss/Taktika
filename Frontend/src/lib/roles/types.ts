import type { PositionsResponse, UserRole } from "@/types/api";

/* ===========================================================================
 * The role abstraction.
 *
 * Everything that differs between PLAYER and the five roles still to come is
 * data in a RoleConfig — required fields, optional fields, bounds, labels, the
 * minimum age, and the request body key. One FieldRenderer consumes it and one
 * schema builder derives validation from it, so rendering and validation
 * cannot drift apart.
 *
 * The test for whether this is holding: no component outside lib/roles and the
 * i18n catalogues should contain the word "player".
 * =========================================================================== */

/**
 * Which control renders a field.
 *
 * `text` is short free text with a max length — NOT a multi-select. The analyst
 * DTO's `toolsUsed` reads like a list ("Wyscout, Python, Tableau") but is
 * declared `@IsString() @MaxLength(300)`, so sending an array is a 400. Coach's
 * `preferredFormation` ("4-2-3-1") is the same shape.
 */
export type FieldKind =
  | "enum-chips"
  | "enum-select"
  | "number"
  | "url"
  | "text";

/** Keys of GET /reference/positions — the enum option sets the server offers. */
export type EnumOptionsKey = keyof PositionsResponse;

export interface FieldSpec {
  /**
   * Wire name. MUST equal the property on the backend DTO: the global
   * ValidationPipe runs `forbidNonWhitelisted`, so a typo here is a 400 rather
   * than a field that quietly does nothing.
   */
  name: string;
  kind: FieldKind;
  /** Leaf key under the role's i18n namespace, e.g. "primaryPosition". */
  i18nKey: string;
  /** Required for enum kinds — which set to read from /reference/positions. */
  optionsKey?: EnumOptionsKey;
  /** Inclusive bounds for `number`, mirroring the DTO's @Min/@Max. */
  min?: number;
  max?: number;
  /** Mirrors @MaxLength, for `url` and `text`. */
  maxLength?: number;
}

/**
 * A rule spanning more than one field, which the per-field specs cannot
 * express — e.g. "secondary position must differ from primary".
 */
export interface RoleRefinement {
  /** Field the message attaches to. */
  path: string;
  /** i18n key, resolved by the renderer like any other validation message. */
  messageKey: string;
  test: (values: Record<string, unknown>) => boolean;
}

export interface RoleConfig {
  role: UserRole;
  /**
   * The ONLY source of the age rule. Forms read it from here; nothing
   * hardcodes a number, because it is 12 for players and 18 for every other
   * role and the account step is shared across all of them.
   */
  minimumAge: number;
  /**
   * Key wrapping the role block in POST /auth/register/profile. Mirrors
   * ROLE_DTO_KEY on the backend. Sending the wrong one is 400 ROLE_MISMATCH.
   */
  dtoKey: string;
  /** i18n namespace holding this role's labels, e.g. "roles.player". */
  i18nNamespace: string;
  /**
   * `d` attributes for the role card's icon, drawn on a 24x24 viewBox by the
   * shared RoleIcon.
   *
   * Path data rather than JSX so this whole directory stays React-free: the
   * verification scripts are plain Node and import these configs directly, and
   * a `.tsx` config would need a JSX transform to do that. It also keeps the
   * icon a property of the role's DATA, so a new role is still one file plus
   * one line in role-config.ts — never a new component.
   */
  iconPaths: string[];
  /** Always visible on the profile step. Non-optional on the backend DTO. */
  requiredFields: FieldSpec[];
  /** Collapsed behind "Add more details" and genuinely skippable. */
  optionalFields: FieldSpec[];
  refinements?: RoleRefinement[];
}

export const DEFAULT_MINIMUM_AGE = 18;
