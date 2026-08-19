"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { ByteCounter } from "@/components/ui/ByteCounter";
import { Field } from "@/components/ui/Field";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Spinner } from "@/components/ui/Spinner";
import { TextInput } from "@/components/ui/TextInput";
import { FormBanner } from "@/components/forms/FormBanner";
import { PasswordStrength } from "@/components/forms/PasswordStrength";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { useValidationMessage } from "@/components/forms/useMessages";
import { useWizardStep } from "@/components/auth/useWizardStep";
import {
  CREDENTIALS_FIELDS,
  PASSWORD_LIMITS,
  PASSWORD_MAX_BYTES,
  buildCredentialsSchema,
  type CredentialsValues,
} from "@/lib/validation/account";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/**
 * Step 2 — email and password. Two typed fields, nothing else.
 *
 * Nothing is sent from here. Both values are buffered — the email into the
 * persisted draft, the password into memory — and the identity step submits
 * them together as one POST /auth/register.
 *
 * This is also where a duplicate-email 409 lands, even though it is raised a
 * step later. See `pendingEmailError` on the draft store.
 */
export default function AccountStepPage() {
  const t = useTranslations("auth.register.account");
  const common = useTranslations("common");
  const guard = useTranslations("guard");
  const message = useValidationMessage();
  const router = useRouter();

  const { ready } = useWizardStep("role");

  const draftEmail = useRegistrationDraft((state) => state.draft.email);
  const storedPassword = useRegistrationDraft((state) => state.password);
  const hydrated = useRegistrationDraft((state) => state.hydrated);
  const patchDraft = useRegistrationDraft((state) => state.patchDraft);
  const setPassword = useRegistrationDraft((state) => state.setPassword);
  const pendingEmailError = useRegistrationDraft(
    (state) => state.pendingEmailError,
  );
  const setPendingEmailError = useRegistrationDraft(
    (state) => state.setPendingEmailError,
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CredentialsValues>({
    resolver: zodResolver(buildCredentialsSchema()),
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });

  const { apiError, clear } = useApiFormError(setError, CREDENTIALS_FIELDS);

  // sessionStorage is read after mount, so the draft arrives one tick late.
  // Re-seeding here is what makes back-navigation from step 3 preserve BOTH
  // fields — the password included, because it is held in the store rather than
  // in this form's state. After a hard reload the password is empty and only it
  // has to be retyped.
  useEffect(() => {
    if (!hydrated) return;
    reset({ email: draftEmail, password: storedPassword });
    // Seeding once on hydration; later writes come from this form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, reset]);

  // The 409 was raised by the identity step, which routed back here. Attach it
  // to the field that caused it, then drop the flag so a later visit is clean.
  useEffect(() => {
    if (!pendingEmailError) return;
    setError("email", {
      type: "server",
      message: `errors.${pendingEmailError}`,
    });
    setPendingEmailError(null);
  }, [pendingEmailError, setError, setPendingEmailError]);

  const password = watch("password") ?? "";

  // Survives the flag being cleared above, so the sign-in link stays visible
  // for as long as the field error it belongs to.
  const emailTaken =
    apiError?.code === "EMAIL_TAKEN" ||
    errors.email?.message === "errors.EMAIL_TAKEN";

  function onSubmit(values: CredentialsValues) {
    clear();
    patchDraft({ email: values.email });
    setPassword(values.password);
    router.push("/register/identity");
  }

  if (!ready) {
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
        {emailTaken && (
          <p className="-mt-4 text-xs">
            <Link
              href="/login"
              className="text-accent-text underline-offset-4 hover:underline"
            >
              {t("emailTakenAction")}
            </Link>
          </p>
        )}

        <div className="flex flex-col gap-4">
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
        </div>

        <Button type="submit" loading={isSubmitting} fullWidth>
          {t("submit")}
        </Button>
      </form>
    </div>
  );
}
