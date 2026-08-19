/* ===========================================================================
 * Wire types — mirror the NestJS DTOs EXACTLY.
 *
 * The API is camelCase end to end (the snake_case columns never leave Prisma),
 * and the global ValidationPipe runs `forbidNonWhitelisted: true`, so sending a
 * property that is not declared on the DTO is a 400 — not a silently ignored
 * extra. Adding a field here without adding it to the backend DTO breaks the
 * request; these types are the contract, not a convenience.
 *
 * Sources:
 *   backend/src/auth/dto/*.ts
 *   backend/src/profiles/dto/*.ts
 *   backend/src/reference/dto/*.ts
 * =========================================================================== */

// ---------------------------------------------------------------------------
// Enumerations (backend/prisma/schema.prisma)
// ---------------------------------------------------------------------------

export const USER_ROLES = [
  "PLAYER",
  "COACH",
  "SCOUT",
  "ANALYST",
  "PHYSICAL_THERAPIST",
  "CLUB_ADMIN",
] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const USER_STATUSES = [
  "PENDING_VERIFICATION",
  "PENDING_PROFILE",
  "ACTIVE",
  "SUSPENDED",
  "DELETED",
] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export type Gender = "MALE" | "FEMALE";

export type PlayerPosition =
  | "GOALKEEPER"
  | "RIGHT_BACK"
  | "CENTER_BACK"
  | "LEFT_BACK"
  | "DEFENSIVE_MIDFIELDER"
  | "CENTRAL_MIDFIELDER"
  | "ATTACKING_MIDFIELDER"
  | "RIGHT_WINGER"
  | "LEFT_WINGER"
  | "STRIKER";

export type PreferredFoot = "LEFT" | "RIGHT" | "BOTH";

export type LeagueLevel =
  | "PREMIER"
  | "SECOND_DIVISION"
  | "THIRD_DIVISION"
  | "YOUTH_ACADEMY"
  | "AMATEUR";

/** backend/prisma/schema.prisma — enum CoachType. */
export type CoachType =
  | "HEAD"
  | "ASSISTANT"
  | "GOALKEEPING"
  | "FITNESS"
  | "YOUTH";

/** backend/prisma/schema.prisma — enum AnalystType. */
export type AnalystType = "VIDEO" | "DATA" | "TACTICAL" | "OPPOSITION";

// ---------------------------------------------------------------------------
// Error envelope (backend/src/common/filters/all-exceptions.filter.ts)
// ---------------------------------------------------------------------------

/**
 * `details` is a FLAT array of class-validator strings on VALIDATION_ERROR
 * (e.g. "email must be an email") and `[]` for domain errors. There is no
 * field-keyed map — see lib/api/errors.ts for how that is handled.
 */
export interface ApiErrorEnvelope {
  success: false;
  error: {
    code: string;
    message: string;
    details: string[];
    correlationId: string;
  };
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

/** POST /auth/register — backend/src/auth/dto/register.dto.ts */
export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  /** ISO calendar date, e.g. "1998-04-23". Not a timestamp. */
  dateOfBirth: string;
  countryId: number;
  cityId: number;
  gender?: Gender;
  phone?: string;
  headline?: string;
  bio?: string;
}

/** 201. Note: no `nextStep` — the next step is derived from `status`. */
export interface RegisterResponse {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  status: UserStatus;
}

/** POST /auth/verify-email — token travels in the BODY, not the query string. */
export interface VerifyEmailRequest {
  token: string;
}

export interface VerifyEmailResponse {
  id: string;
  status: UserStatus;
}

export interface LoginRequest {
  email: string;
  password: string;
}

/** 200 for both login and refresh. No user object, no refresh token in the body. */
export interface SessionResponse {
  accessToken: string;
  /** Seconds. 900 (15 min). */
  expiresIn: number;
}

/** GET /auth/me — OWN_USER_SELECT in backend/src/auth/auth.service.ts */
export interface MeResponse {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  status: UserStatus;
  headline: string | null;
  bio: string | null;
  countryId: number | null;
  cityId: number | null;
  avatarUrl: string | null;
  dateOfBirth: string;
  gender: Gender | null;
  emailVerifiedAt: string | null;
  followersCount: number;
  followingCount: number;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Profile completion — POST /auth/register/profile
// ---------------------------------------------------------------------------

/** backend/src/profiles/dto/player-profile.dto.ts */
export interface PlayerProfilePayload {
  primaryPosition: PlayerPosition;
  preferredFoot: PreferredFoot;
  leagueLevel: LeagueLevel;
  secondaryPosition?: PlayerPosition | null;
  heightCm?: number | null;
  weightKg?: number | null;
  jerseyNumber?: number | null;
  portfolioLink?: string | null;
}

/**
 * Six optional sibling keys; send EXACTLY ONE and it must match the role in the
 * access token, or the request is 400 ROLE_MISMATCH. The key per role is the
 * `dtoKey` on that role's entry in lib/roles — never a literal at the call site.
 */
export interface CompleteProfileRequest {
  player?: PlayerProfilePayload;
  coach?: Record<string, unknown>;
  scout?: Record<string, unknown>;
  analyst?: Record<string, unknown>;
  therapist?: Record<string, unknown>;
  clubAdmin?: Record<string, unknown>;
}

export interface CompleteProfileResponse {
  status: UserStatus;
  profile: PlayerProfilePayload;
}

// ---------------------------------------------------------------------------
// Reference data
// ---------------------------------------------------------------------------

/** Every reference LIST endpoint returns this envelope. */
export interface Page<T> {
  items: T[];
  nextCursor: string | null;
}

export interface Country {
  id: number;
  /** ISO-3166 alpha-2, e.g. "EG". Match on this, never on a seeded id. */
  code: string;
  nameEn: string;
  nameAr: string | null;
}

export interface City {
  id: number;
  countryId: number;
  nameEn: string;
  nameAr: string | null;
}

/**
 * GET /reference/positions — NOT a list envelope, and not role-scoped: all six
 * enum sets always come back and the caller picks the ones its role needs.
 * Raw enum values only; EN/AR display strings are ours (PRD §9.12, tier 2).
 */
export interface PositionsResponse {
  playerPositions: PlayerPosition[];
  preferredFeet: PreferredFoot[];
  leagueLevels: LeagueLevel[];
  coachTypes: CoachType[];
  // No scout config exists yet, so nothing reads this and it stays untyped
  // rather than declaring a union the app has no labels for.
  scoutTypes: string[];
  analystTypes: AnalystType[];
}
