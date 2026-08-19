"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { CharCounter } from "@/components/ui/CharCounter";
import { Collapsible } from "@/components/ui/Collapsible";
import { Field } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/Spinner";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { CountryCityFields } from "@/components/forms/CountryCityFields";
import { DateOfBirthInput } from "@/components/forms/DateOfBirthInput";
import { FormBanner } from "@/components/forms/FormBanner";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { useValidationMessage } from "@/components/forms/useMessages";
import { useWizardStep } from "@/components/auth/useWizardStep";
import { register as registerAccount } from "@/lib/api/auth";
import {
  BIO_MAX,
  HEADLINE_MAX,
  IDENTITY_FIELDS,
  buildIdentitySchema,
  type IdentityValues,
} from "@/lib/validation/account";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/**
 * Step 3 — name, date of birth, location.
 *
 * Two typed fields and two selects. This is the step that SUBMITS: it combines
 * the credentials buffered by step 2 with its own fields into one
 * POST /auth/register, so an abandoned signup leaves nothing on the server.
 *
 * headline and bio live here rather than on the profile step because they
 * belong to RegisterDto — the role blocks reject them outright, and the global
 * pipe runs forbidNonWhitelisted.
 */
export default function IdentityStepPage() {
  const t = useTranslations("auth.register.identity");
  const common = useTranslations("common");
  const guard = useTranslations("guard");
  const message = useValidationMessage();
  const router = useRouter();

  // Requires a password in memory, not just a role: a hard reload keeps the
  // persisted draft but loses the password, and there is nothing to register
  // with. That case bounces back to the account step, where the email prefills.
  const { ready, config } = useWizardStep("role+password");

  const draft = useRegistrationDraft((state) => state.draft);
  const password = useRegistrationDraft((state) => state.password);
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const patchDraft = useRegistrationDraft((state) => state.patchDraft);
  const markSubmitted = useRegistrationDraft((state) => state.markSubmitted);
  const setPendingEmailError = useRegistrationDraft(
    (state) => state.setPendingEmailError,
  );

  // The age floor comes from the role, never from a literal: 12 for players and
  // 18 for everyone else. The helper text below quotes the same number.
  const minimumAge = config?.minimumAge ?? null;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<IdentityValues>({
    // minimumAge is null only while the guard is still deciding, and the form
    // is not rendered then. 0 keeps the resolver total without inventing a rule.
    resolver: zodResolver(buildIdentitySchema(minimumAge ?? 0)),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      dateOfBirth: "",
      countryId: undefined as unknown as number,
      cityId: undefined as unknown as number,
      headline: "",
      bio: "",
    },
  });

  const { apiError, handle, clear } = useApiFormError(setError, IDENTITY_FIELDS);

  useEffect(() => {
    if (!hydrated) return;
    reset({
      fullName: draft.fullName,
      dateOfBirth: draft.dateOfBirth,
      countryId: draft.countryId ?? (undefined as unknown as number),
      cityId: draft.cityId ?? (undefined as unknown as number),
      headline: draft.headline,
      bio: draft.bio,
    });
    // Seeding once on hydration; later writes come from this form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, reset]);

  const headline = watch("headline") ?? "";
  const bio = watch("bio") ?? "";
  const countryId = watch("countryId") ?? null;
  const cityId = watch("cityId") ?? null;

  async function onSubmit(values: IdentityValues) {
    if (!draft.role) return;
    clear();

    // Persist before the request so a failure does not cost the user their
    // typing, and so back-navigation finds it.
    patchDraft({
      fullName: values.fullName,
      dateOfBirth: values.dateOfBirth,
      countryId: values.countryId,
      cityId: values.cityId,
      headline: values.headline ?? "",
      bio: values.bio ?? "",
    });

    try {
      await registerAccount({
        email: draft.email,
        password,
        fullName: values.fullName,
        role: draft.role,
        dateOfBirth: values.dateOfBirth,
        countryId: values.countryId,
        cityId: values.cityId,
        // Omitted rather than sent empty: the DTO caps their length but an
        // empty string is not the same as "not provided".
        ...(values.headline ? { headline: values.headline } : {}),
        ...(values.bio ? { bio: values.bio } : {}),
      });

      markSubmitted(draft.email);
      router.push("/register/verify");
    } catch (error) {
      const normalized = handle(error);

      // The email was typed two screens ago, so showing "already registered"
      // here would point at a field this page does not render. Park the code
      // and route back to the step that owns it, which attaches it to the field
      // and offers the sign-in link.
      if (normalized.code === "EMAIL_TAKEN") {
        setPendingEmailError("EMAIL_TAKEN");
        router.replace("/register/account");
      }
    }
  }

  if (!ready || minimumAge === null) {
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

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h1>
        <p className="text-sm text-muted">{t("subtitle")}</p>
      </header>

      <FormBanner error={apiError} />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6"
      >
        <Field
          label={t("fullName")}
          hint={t("fullNameHint")}
          error={message(errors.fullName?.message)}
        >
          {({ id, describedBy, invalid }) => (
            <TextInput
              id={id}
              autoComplete="name"
              aria-describedby={describedBy}
              aria-invalid={invalid || undefined}
              {...register("fullName")}
            />
          )}
        </Field>

        {/* The rule is stated before submit, not discovered by failing it, and
          * the number comes from the chosen role. */}
        <Field
          label={t("dateOfBirth")}
          hint={t("ageRule", { minimumAge })}
          error={message(errors.dateOfBirth?.message, { minimumAge })}
        >
          {({ id, describedBy, invalid }) => (
            <DateOfBirthInput
              id={id}
              describedBy={describedBy}
              invalid={invalid}
              minimumAge={minimumAge}
              value={watch("dateOfBirth") ?? ""}
              onChange={(value) =>
                setValue("dateOfBirth", value, { shouldValidate: true })
              }
            />
          )}
        </Field>

        <CountryCityFields
          countryId={countryId}
          cityId={cityId}
          onCountryChange={(id) =>
            setValue("countryId", id as number, { shouldValidate: true })
          }
          onCityChange={(id) =>
            setValue("cityId", id as number, { shouldValidate: true })
          }
          countryError={message(errors.countryId?.message)}
          cityError={message(errors.cityId?.message)}
        />

        <Collapsible label={(open) => (open ? t("hideDetails") : t("moreDetails"))}>
          <div className="flex flex-col gap-4">
            <Field
              label={t("headline")}
              hint={t("headlineHint")}
              optionalLabel={common("optional")}
              adornment={<CharCounter value={headline} max={HEADLINE_MAX} />}
              error={message(errors.headline?.message)}
            >
              {({ id, describedBy, invalid }) => (
                <TextInput
                  id={id}
                  maxLength={HEADLINE_MAX}
                  aria-describedby={describedBy}
                  aria-invalid={invalid || undefined}
                  {...register("headline")}
                />
              )}
            </Field>

            <Field
              label={t("bio")}
              hint={t("bioHint")}
              optionalLabel={common("optional")}
              adornment={<CharCounter value={bio} max={BIO_MAX} />}
              error={message(errors.bio?.message)}
            >
              {({ id, describedBy, invalid }) => (
                <Textarea
                  id={id}
                  maxLength={BIO_MAX}
                  aria-describedby={describedBy}
                  aria-invalid={invalid || undefined}
                  {...register("bio")}
                />
              )}
            </Field>
          </div>
        </Collapsible>

        {/* Disabled in flight: register is capped at 5/hour/IP, so a
          * double-submit costs the user a real attempt. */}
        <Button type="submit" loading={isSubmitting} fullWidth>
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </div>
  );
}
