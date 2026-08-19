"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/TextInput";
import { Link } from "@/i18n/navigation";
import { useValidationMessage } from "@/components/forms/useMessages";
import { forgotPassword } from "@/lib/api/auth";
import { passwordRecoveryEnabled } from "@/lib/features";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validation/credentials";

/**
 * Request a password reset.
 *
 * The confirmation is identical whether or not an account exists, and it is
 * shown even when the request fails: this endpoint always answers 200 by
 * design, so a visible failure here would leak exactly what the uniform
 * response exists to hide.
 *
 * POST /auth/forgot-password does not exist in the backend yet. The flag hides
 * this route's entry points rather than leaving a link to a 404 — see
 * lib/features.ts.
 */
export default function ForgotPasswordPage() {
  const t = useTranslations("auth.forgot");
  const message = useValidationMessage();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  if (!passwordRecoveryEnabled) {
    return (
      <div className="flex flex-col gap-6">
        <Alert tone="info" title={t("unavailableTitle")}>
          {t("unavailableBody")}
        </Alert>
        <BackLink label={t("backToLogin")} />
      </div>
    );
  }

  if (sent) {
    return (
      <div className="flex flex-col gap-6">
        <Alert tone="success" title={t("sentTitle")}>
          {t("sentBody")}
        </Alert>
        <BackLink label={t("backToLogin")} />
      </div>
    );
  }

  async function onSubmit(values: ForgotPasswordValues) {
    try {
      await forgotPassword(values.email);
    } catch {
      // Deliberately swallowed. Showing an error for an unknown address is the
      // account-enumeration leak this whole flow is shaped to avoid.
    } finally {
      setSent(true);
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

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5"
      >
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

        <Button type="submit" loading={isSubmitting} fullWidth>
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>

      <BackLink label={t("backToLogin")} />
    </div>
  );
}

function BackLink({ label }: { label: string }) {
  return (
    <p className="text-center text-sm">
      <Link
        href="/login"
        className="text-accent-text underline-offset-4 hover:underline"
      >
        {label}
      </Link>
    </p>
  );
}
