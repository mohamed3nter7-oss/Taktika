"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Spinner } from "@/components/ui/Spinner";
import { RoleProfileForm } from "@/components/auth/RoleProfileForm";
import { useAuthGuard } from "@/components/auth/useAuthGuard";
import { getPositions } from "@/lib/api/reference";
import { getRoleConfig } from "@/lib/roles/role-config";
import { useAuthStore } from "@/stores/auth-store";
import type { PositionsResponse } from "@/types/api";

/**
 * Step 3 — role-specific details.
 *
 * Reachable only while PENDING_PROFILE: the guard sends an ACTIVE account to
 * the feed and an anonymous visitor to login, which mirrors what the backend
 * would answer anyway (403 PROFILE_INCOMPLETE / PROFILE_ALREADY_COMPLETED).
 *
 * The role comes from the authenticated user, not the wizard draft. Someone can
 * finish verification in a different browser from the one they registered in,
 * where the draft does not exist — the token is the only reliable source.
 */
export default function ProfileStepPage() {
  const t = useTranslations("auth.register.profile");
  const guard = useTranslations("guard");
  const { ready, checking } = useAuthGuard("PENDING_PROFILE");
  const role = useAuthStore((state) => state.user?.role ?? null);

  const [positions, setPositions] = useState<PositionsResponse | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;

    getPositions()
      .then((data) => {
        if (!cancelled) setPositions(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [ready]);

  if (!ready) {
    return (
      <div
        className="flex flex-col items-center gap-4 py-10 text-center"
        aria-live="polite"
      >
        <Spinner className="size-6 text-accent" />
        <p className="text-sm text-muted">
          {checking ? guard("checking") : guard("redirecting")}
        </p>
      </div>
    );
  }

  // Reference data is what the form is built from — without it there are no
  // options and no schema, so this says the load failed rather than rendering
  // an empty form the user cannot complete.
  if (failed) {
    return <Alert tone="error">{t("loadFailed")}</Alert>;
  }

  // The options drive both the controls and the schema, so the form cannot be
  // built before they arrive — hence a mount-when-loaded child rather than a
  // form that revalidates itself once the data changes underneath it.
  if (!positions || !role) {
    return (
      <div
        className="flex flex-col items-center gap-4 py-10 text-center"
        aria-live="polite"
      >
        <Spinner className="size-6 text-accent" />
        <p className="text-sm text-muted">{guard("checking")}</p>
      </div>
    );
  }

  return <RoleProfileForm config={getRoleConfig(role)} positions={positions} />;
}
