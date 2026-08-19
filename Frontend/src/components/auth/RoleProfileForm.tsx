"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Collapsible } from "@/components/ui/Collapsible";
import { Alert } from "@/components/ui/Alert";
import { useRouter } from "@/i18n/navigation";
import { FieldRenderer } from "@/components/forms/FieldRenderer";
import { FormBanner } from "@/components/forms/FormBanner";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { completeProfile } from "@/lib/api/auth";
import {
  buildRoleSchema,
  pruneEmpty,
  roleFieldNames,
} from "@/lib/roles/build-schema";
import type { RoleConfig } from "@/lib/roles/types";
import { useAuthStore } from "@/stores/auth-store";
import { useRegistrationDraft } from "@/stores/registration-draft-store";
import type { PositionsResponse } from "@/types/api";

/**
 * The profile step, rendered entirely from a RoleConfig.
 *
 * No role is named anywhere in this file. Required fields, optional fields,
 * bounds, labels and the request body key all arrive as data, and the schema is
 * derived from the same specs the renderer draws — so validation and rendering
 * cannot disagree about what a field allows.
 */
export function RoleProfileForm({
  config,
  positions,
}: {
  config: RoleConfig;
  positions: PositionsResponse;
}) {
  const t = useTranslations("auth.register.profile");
  // The heading, the subtitle and the "why this is required" line are all
  // role-specific — "a player without a position" is not true of a coach. They
  // live in the role's own namespace as complete sentences rather than being
  // assembled from a shared template with the role name interpolated, because
  // Arabic forms them as possessive constructions that cannot be built from
  // parts. Same reason the wizard's step label is role-owned.
  const roleText = useTranslations(config.i18nNamespace);
  const router = useRouter();
  const reloadUser = useAuthStore((state) => state.reloadUser);
  const resetDraft = useRegistrationDraft((state) => state.reset);

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(buildRoleSchema(config, positions)),
    mode: "onBlur",
    defaultValues: Object.fromEntries(
      [...config.requiredFields, ...config.optionalFields].map((spec) => [
        spec.name,
        "",
      ]),
    ),
  });

  const { apiError, handle, clear } = useApiFormError(
    setError,
    roleFieldNames(config),
  );

  async function onSubmit(values: Record<string, unknown>) {
    clear();

    try {
      // The body key comes from the config; sending the wrong block, or more
      // than one, is a 400 ROLE_MISMATCH.
      await completeProfile({ [config.dtoKey]: pruneEmpty(values) });

      // completeProfile() already performed the mandatory POST /auth/refresh —
      // the previous access token still carried PENDING_PROFILE, and every
      // request after this would 403 without a reissued one.
      await reloadUser();
      resetDraft();
      router.replace("/feed");
    } catch (error) {
      const normalized = handle(error);

      // Completion is one-shot. If it already ran, the account is ACTIVE and
      // the only sensible move is forward, not an error the user cannot fix.
      if (normalized.code === "PROFILE_ALREADY_COMPLETED") {
        await reloadUser();
        resetDraft();
        router.replace("/feed");
      }
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {roleText("profileTitle")}
        </h1>
        <p className="text-sm text-muted">{roleText("profileSubtitle")}</p>
      </header>

      <FormBanner error={apiError} />

      {/* States the rule before the user hits it, rather than after. */}
      <Alert tone="info">{roleText("profileWhy")}</Alert>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-5">
          {config.requiredFields.map((spec) => (
            <FieldRenderer
              key={spec.name}
              spec={spec}
              namespace={config.i18nNamespace}
              positions={positions}
              control={control}
              required
            />
          ))}
        </div>

        {config.optionalFields.length > 0 && (
          <Collapsible
            label={(open) => (open ? t("hideDetails") : t("moreDetails"))}
          >
            <div className="flex flex-col gap-5">
              <p className="text-xs text-faint">{t("optionalNote")}</p>
              {config.optionalFields.map((spec) => (
                <FieldRenderer
                  key={spec.name}
                  spec={spec}
                  namespace={config.i18nNamespace}
                  positions={positions}
                  control={control}
                  required={false}
                />
              ))}
            </div>
          </Collapsible>
        )}

        <Button type="submit" loading={isSubmitting} fullWidth>
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </div>
  );
}
