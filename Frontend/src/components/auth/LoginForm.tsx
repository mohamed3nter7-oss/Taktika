"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { TextInput } from "@/components/ui/TextInput";
import { FormBanner } from "@/components/forms/FormBanner";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { useValidationMessage } from "@/components/forms/useMessages";
import { loginSchema, type LoginValues } from "@/lib/validation/credentials";
import { useAuthStore } from "@/stores/auth-store";
import type { MeResponse } from "@/types/api";

const LOGIN_FIELDS = ["email", "password"] as const;

/**
 * The sign-in form, shared by /login and the verification success screen.
 *
 * One component so the two entry points cannot drift on the thing that matters:
 * a failed login is a single uniform message that never says which field was
 * wrong. Attaching the error to the password field would confirm the email
 * exists, which is exactly what the backend's uniform 401 avoids.
 */
export function LoginForm({
  defaultEmail = "",
  submitLabel,
  submittingLabel,
  onSuccess,
  onUnverified,
}: {
  defaultEmail?: string;
  submitLabel: string;
  submittingLabel: string;
  onSuccess: (user: MeResponse) => void;
  /** Called instead of showing a banner when the account is not yet verified. */
  onUnverified?: (email: string) => void;
}) {
  const t = useTranslations("auth.login");
  const common = useTranslations("common");
  const message = useValidationMessage();
  const signIn = useAuthStore((state) => state.signIn);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: { email: defaultEmail, password: "" },
  });

  const { apiError, handle, clear } = useApiFormError(setError, LOGIN_FIELDS);

  async function onSubmit(values: LoginValues) {
    clear();
    try {
      const user = await signIn(values.email, values.password);
      onSuccess(user);
    } catch (error) {
      const normalized = handle(error);
      if (normalized.code === "EMAIL_NOT_VERIFIED" && onUnverified) {
        onUnverified(values.email);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <FormBanner error={apiError} />

      <Field label={t("email")} error={message(errors.email?.message)}>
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

      <Field label={t("password")} error={message(errors.password?.message)}>
        {({ id, describedBy, invalid }) => (
          <PasswordInput
            id={id}
            autoComplete="current-password"
            showLabel={common("showPassword")}
            hideLabel={common("hidePassword")}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            {...register("password")}
          />
        )}
      </Field>

      <Button type="submit" loading={isSubmitting} fullWidth>
        {isSubmitting ? submittingLabel : submitLabel}
      </Button>
    </form>
  );
}
