"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Collapsible } from "@/components/ui/Collapsible";
import { CharCounter } from "@/components/ui/CharCounter";
import { Field } from "@/components/ui/Field";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { TextInput } from "@/components/ui/TextInput";
import { Textarea } from "@/components/ui/Textarea";
import { CountryCityFields } from "@/components/forms/CountryCityFields";
import { DateOfBirthInput } from "@/components/forms/DateOfBirthInput";
import { FormBanner } from "@/components/forms/FormBanner";
import { PasswordStrength } from "@/components/forms/PasswordStrength";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { useValidationMessage } from "@/components/forms/useMessages";
import { ByteCounter } from "@/components/ui/ByteCounter";
import { register as registerAccount } from "@/lib/api/auth";
import { getRoleConfig } from "@/lib/roles/role-config";
import {
  ACCOUNT_FIELDS,
  BIO_MAX,
  HEADLINE_MAX,
  PASSWORD_LIMITS,
  PASSWORD_MAX_BYTES,
  buildAccountSchema,
  type AccountValues,
} from "@/lib/validation/account";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/**
 * Step 1 — account and identity.
 *
 * Four typed fields (email, password, name, date of birth); everything else is
 * a tap. Both panes submit as ONE POST /auth/register, so an abandoned form
 * leaves nothing behind on the server.
 *
 * headline and bio live here rather than on the profile step because they
 * belong to RegisterDto — the player DTO rejects them outright, and the global
 * pipe runs forbidNonWhitelisted.
 */
export default function AccountStepPage() {
  const t = useTranslations("auth.register.account");
  const common = useTranslations("common");
  const message = useValidationMessage();
  const router = useRouter();

  const draft = useRegistrationDraft((state) => state.draft);
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const patchDraft = useRegistrationDraft((state) => state.patchDraft);
  const markSubmitted = useRegistrationDraft((state) => state.markSubmitted);

  // The age floor comes from the role, never from a literal: it is 12 for
  // players and 18 for every other role, and this form is shared by all of them.
  const roleConfig = getRoleConfig(draft.role);
  const { minimumAge } = roleConfig;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AccountValues>({
    resolver: zodResolver(buildAccountSchema(minimumAge)),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      fullName: "",
      dateOfBirth: "",
      countryId: undefined as unknown as number,
      cityId: undefined as unknown as number,
      headline: "",
      bio: "",
    },
  });

  const { apiError, handle, clear } = useApiFormError(setError, ACCOUNT_FIELDS);

  // sessionStorage is read after mount, so the draft arrives one tick late.
  // Re-seeding here is what makes back-navigation preserve typed values —
  // except the password, which is never persisted and must be retyped.
  useEffect(() => {
    if (!hydrated) return;
    reset({
      email: draft.email,
      password: "",
      fullName: draft.fullName,
      dateOfBirth: draft.dateOfBirth,
      countryId: draft.countryId ?? (undefined as unknown as number),
      cityId: draft.cityId ?? (undefined as unknown as number),
      headline: draft.headline,
      bio: draft.bio,
    });
    // Seeding once on hydration; later draft writes come from this form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, reset]);

  const password = watch("password") ?? "";
  const headline = watch("headline") ?? "";
  const bio = watch("bio") ?? "";
  const countryId = watch("countryId") ?? null;
  const cityId = watch("cityId") ?? null;

  async function onSubmit(values: AccountValues) {
    clear();

    // Persist everything except the password, so a later back-navigation or a
    // failed submit does not cost the user their typing.
    patchDraft({
      email: values.email,
      fullName: values.fullName,
      dateOfBirth: values.dateOfBirth,
      countryId: values.countryId,
      cityId: values.cityId,
      headline: values.headline ?? "",
      bio: values.bio ?? "",
    });

    try {
      await registerAccount({
        email: values.email,
        password: values.password,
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

      markSubmitted(values.email);
      router.push("/register/verify");
    } catch (error) {
      handle(error);
    }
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

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
        <fieldset className="flex flex-col gap-4 border-0 p-0">
          <legend className="sr-only">{t("credentialsLegend")}</legend>

          <Field
            label={t("email")}
            hint={t("emailHint")}
            error={message(errors.email?.message)}
          >
            {({ id, describedBy, invalid }) => (
              <TextInput
                id={id}
                type="email"
                inputMode="email"
                autoComplete="email"
                aria-describedby={describedBy}
                aria-invalid={invalid || undefined}
                {...register("email")}
              />
            )}
          </Field>

          {/* The backend already revealed the address exists by answering 409,
            * so a vague message would only strand a legitimate user. */}
          {apiError?.code === "EMAIL_TAKEN" && (
            <p className="-mt-2 text-xs">
              <Link
                href="/login"
                className="text-accent-text underline-offset-4 hover:underline"
              >
                {t("emailTakenAction")}
              </Link>
            </p>
          )}

          <Field
            label={t("password")}
            hint={t("passwordHint", PASSWORD_LIMITS)}
            // The counter appears only once there is something to count, so an
            // untouched field is not pre-loaded with a constraint.
            adornment={
              password ? (
                <ByteCounter value={password} max={PASSWORD_MAX_BYTES} />
              ) : undefined
            }
            error={message(errors.password?.message, PASSWORD_LIMITS)}
          >
            {({ id, describedBy, invalid }) => (
              <PasswordInput
                id={id}
                autoComplete="new-password"
                showLabel={common("showPassword")}
                hideLabel={common("hidePassword")}
                aria-describedby={describedBy}
                aria-invalid={invalid || undefined}
                {...register("password")}
              />
            )}
          </Field>

          <PasswordStrength password={password} />
        </fieldset>

        <fieldset className="flex flex-col gap-4 border-0 p-0">
          <legend className="sr-only">{t("identityLegend")}</legend>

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

          {/* The rule is stated before submit, not discovered by failing it. */}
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
        </fieldset>

        <Collapsible
          label={(open) => (open ? t("hideDetails") : t("moreDetails"))}
        >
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

        <div className="flex flex-col gap-4">
          {/* Disabled in flight: register is capped at 5/hour/IP, so a
            * double-submit costs the user a real attempt. */}
          <Button type="submit" loading={isSubmitting} fullWidth>
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>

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
      </form>
    </div>
  );
}
