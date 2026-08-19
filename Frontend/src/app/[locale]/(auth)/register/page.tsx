"use client";

import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { RoleCard } from "@/components/auth/RoleCard";
import { roleConfig, registrableRoles } from "@/lib/roles/role-config";
import type { RoleConfig } from "@/lib/roles/types";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/**
 * Step 1 — choose your role.
 *
 * Zero typed fields: one tap and you are on the next screen. Everything on this
 * page comes from the role map, so adding a role is a config file and a line in
 * role-config.ts — this file does not change, and no role is named in it.
 *
 * The three roles the backend supports but the frontend has no config for
 * (SCOUT, PHYSICAL_THERAPIST, CLUB_ADMIN) are absent rather than disabled. A
 * greyed-out card is an invitation to tap something that cannot work; one line
 * of copy says the same thing without the dead end.
 */
export default function RoleStepPage() {
  const t = useTranslations("auth.register.role");
  const common = useTranslations("common");
  const router = useRouter();

  const patchDraft = useRegistrationDraft((state) => state.patchDraft);

  function onSelect(config: RoleConfig) {
    // Write first, navigate second: the next step guards on this value, so
    // arriving there without it would bounce straight back.
    patchDraft({ role: config.role });
    router.push("/register/account");
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h1>
        <p className="text-sm text-muted">{t("subtitle")}</p>
      </header>

      <div className="flex flex-col gap-3">
        {registrableRoles().map((role) => (
          <RoleCard key={role} config={roleConfig[role]!} onSelect={onSelect} />
        ))}
      </div>

      {/* Stated before the choice, not discovered after it: the role decides
        * which profile table the account gets and there is no change-role
        * endpoint. */}
      <p className="rounded-md border border-border bg-surface px-4 py-3 text-sm text-muted">
        {t("cannotChange")}
      </p>

      <p className="text-center text-sm text-faint">{t("moreSoon")}</p>

      <p className="text-center text-sm text-muted">
        {t("haveAccount")}{" "}
        <Link
          href="/login"
          className="text-accent-text underline-offset-4 hover:underline"
        >
          {common("signIn")}
        </Link>
      </p>
    </div>
  );
}
