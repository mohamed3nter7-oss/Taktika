import type { UserRole } from "@/types/api";
import { analystConfig } from "./analyst";
import { coachConfig } from "./coach";
import { playerConfig } from "./player";
import { DEFAULT_MINIMUM_AGE, type RoleConfig } from "./types";

/**
 * The role map. PLAYER is the first entry, not a special case — the remaining
 * roles are additional entries here and a sibling of player.ts.
 *
 * Partial because only registrable-and-implemented roles appear. `getRoleConfig`
 * throwing on a missing one is deliberate: a role that reaches the wizard
 * without a config is a routing bug, and failing loudly in development beats
 * rendering an empty form.
 *
 * Insertion order is the order the role cards render in, so this list is also
 * the editorial decision about what a visitor sees first.
 *
 * SCOUT, PHYSICAL_THERAPIST and CLUB_ADMIN are absent deliberately. The backend
 * supports all six, but an absent entry is what keeps them off the role step —
 * they are not rendered as disabled cards.
 */
export const roleConfig: Partial<Record<UserRole, RoleConfig>> = {
  PLAYER: playerConfig,
  COACH: coachConfig,
  ANALYST: analystConfig,
};

export function getRoleConfig(role: UserRole): RoleConfig {
  const config = roleConfig[role];
  if (!config) {
    throw new Error(`No role config registered for "${role}".`);
  }
  return config;
}

/** Roles a visitor can currently sign up as. Drives the (future) role step. */
export function registrableRoles(): UserRole[] {
  return Object.keys(roleConfig) as UserRole[];
}

/**
 * Age floor for a role that has no config yet, so the account step still has a
 * correct rule to enforce if role selection ever lands before a role's fields do.
 */
export function minimumAgeForRole(role: UserRole): number {
  return roleConfig[role]?.minimumAge ?? DEFAULT_MINIMUM_AGE;
}

export { DEFAULT_MINIMUM_AGE };
export type { FieldSpec, RoleConfig } from "./types";
