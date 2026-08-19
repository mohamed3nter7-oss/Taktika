"use client";

import { useEffect } from "react";
import { useRouter } from "@/i18n/navigation";
import { getRoleConfig } from "@/lib/roles/role-config";
import type { RoleConfig } from "@/lib/roles/types";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/**
 * What a wizard step needs in the draft before it can render.
 *
 * `role` — the role step has run, so there is a config to drive the form and an
 * age floor to enforce.
 * `role+password` — additionally, the account step has run IN THIS PAGE
 * LIFETIME. The password is memory-only, so a hard reload satisfies `role`
 * (persisted) but not this.
 */
export type StepRequirement = "role" | "role+password";

/**
 * Deep-link guard for the registration wizard.
 *
 * Someone who opens /register/identity directly, or reloads it, has no business
 * being there: without a role there is no age rule to apply and no config to
 * render, and without a password there is nothing to register with. Both send
 * them back rather than rendering a form that cannot submit.
 *
 * `hydrated` is load-bearing. sessionStorage is read after mount, so on the
 * first paint the draft is always empty — deciding then would bounce every
 * user, including the ones who arrived legitimately.
 */
export function useWizardStep(requires: StepRequirement): {
  ready: boolean;
  config: RoleConfig | null;
} {
  const router = useRouter();
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const role = useRegistrationDraft((state) => state.draft.role);
  const hasPassword = useRegistrationDraft((state) => state.password !== "");

  const satisfied =
    role !== null && (requires === "role" || hasPassword);

  useEffect(() => {
    if (!hydrated || satisfied) return;

    // replace, not push: a bounced step must not sit in history for the back
    // button to land on again.
    router.replace(role === null ? "/register" : "/register/account");
  }, [hydrated, satisfied, role, router]);

  return {
    ready: hydrated && satisfied,
    // Resolved only once satisfied, so getRoleConfig never sees a null role.
    config: hydrated && satisfied && role !== null ? getRoleConfig(role) : null,
  };
}
