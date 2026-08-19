"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Link } from "@/i18n/navigation";
import { FormBanner } from "@/components/forms/FormBanner";
import { PasswordStrength } from "@/components/forms/PasswordStrength";
import { useApiFormError } from "@/components/forms/useApiFormError";
import { useValidationMessage } from "@/components/forms/useMessages";
import { resetPassword } from "@/lib/api/auth";
import { passwordRecoveryEnabled } from "@/lib/features";
import { ByteCounter } from "@/components/ui/ByteCounter";
import {
  PASSWORD_LIMITS,
  PASSWORD_MAX_BYTES,
} from "@/lib/validation/account";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/lib/validation/credentials";

const RESET_FIELDS = ["password"] as const;

/**
 * Set a new password from an emailed link.
 *
 * Unlike the request step, failure here IS shown: the user holds a specific
 * token, so "this link expired" is actionable and reveals nothing. A successful
 * reset revokes every refresh token for the account, which the confirmation
 * says plainly — otherwise being signed out on their other devices reads as a
 * fault rather than the security measure it is.
 *
 * POST /auth/reset-password does not exist in the backend yet; the flag keeps
 * this route unreachable until it does.
 */
export function ResetPasswordScreen() {
  const t = useTranslations("auth.reset");
  // The password rule is identical to registration's, so it is stated once and
  // read from there rather than duplicated under a second namespace.
  const tAccount = useTranslations("auth.register.account");
  const message = useValidationMessage();
  const searchParams = useSearchParams();
  const [done, setDone] = useState(false);

  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onBlur",
    defaultValues: { password: "" },
  });

  const { apiError, handle, clear } = useApiFormError(setError, RESET_FIELDS);
  const password = watch("password") ?? "";

  if (!passwordRecoveryEnabled) {
    return (
      <Outcome
        tone="info"
        title={t("unavailableTitle")}
        body={t("unavailableBody")}
        link={t("goToLogin")}
      />
    );
  }

  if (!token) {
    return (
      <Outcome
        tone="error"
        title={t("missingTitle")}
        body={t("missingBody")}
        link={t("goToLogin")}
      />
    );
  }

  if (done) {
    return (
      <Outcome
        tone="success"
        title={t("successTitle")}
        body={t("successBody")}
        link={t("goToLogin")}
      />
    );
  }

  async function onSubmit(values: ResetPasswordValues) {
    clear();
    try {
      await resetPassword(token!, values.password);
      setDone(true);
    } catch (error) {
      handle(error);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h1>
      </header>

      <FormBanner error={apiError} />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5"
      >
        <Field
          label={t("password")}
          hint={tAccount("passwordHint", PASSWORD_LIMITS)}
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
              showLabel={t("password")}
              hideLabel={t("password")}
              aria-describedby={describedBy}
              aria-invalid={invalid || undefined}
              {...register("password")}
            />
          )}
        </Field>

        <PasswordStrength password={password} />

        <Button type="submit" loading={isSubmitting} fullWidth>
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </div>
  );
}

function Outcome({
  tone,
  title,
  body,
  link,
}: {
  tone: "info" | "error" | "success";
  title: string;
  body: string;
  link: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      <Alert tone={tone} title={title}>
        {body}
      </Alert>
      <p className="text-center text-sm">
        <Link
          href="/login"
          className="text-accent-text underline-offset-4 hover:underline"
        >
          {link}
        </Link>
      </p>
    </div>
  );
}
