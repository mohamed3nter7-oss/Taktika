"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { passwordRecoveryEnabled } from "@/lib/features";
import { useRegistrationDraft } from "@/stores/registration-draft-store";

/** Only same-site paths are honoured, so `?next=` cannot become an open redirect. */
function safeNext(value: string | null): string | null {
  if (!value) return null;
  const decoded = decodeURIComponent(value);
  return decoded.startsWith("/") && !decoded.startsWith("//") ? decoded : null;
}

export function LoginScreen() {
  const t = useTranslations("auth.login");
  const router = useRouter();
  const searchParams = useSearchParams();
  const markSubmitted = useRegistrationDraft((state) => state.markSubmitted);

  const next = safeNext(searchParams.get("next"));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">
          {t("title")}
        </h1>
        <p className="text-sm text-muted">{t("subtitle")}</p>
      </header>

      <LoginForm
        submitLabel={t("submit")}
        submittingLabel={t("submitting")}
        onSuccess={(user) => {
          // Status decides the destination before any saved `next` does: an
          // unfinished profile is blocked from every other route server-side,
          // so honouring `next` here would only bounce them back.
          if (user.status === "PENDING_PROFILE") {
            router.replace("/register/profile");
            return;
          }
          router.replace(next ?? "/feed");
        }}
        onUnverified={(email) => {
          // Carry the address across so the verify screen can name it.
          markSubmitted(email);
          router.push("/register/verify");
        }}
      />

      <div className="flex flex-col gap-2 text-center text-sm text-muted">
        {passwordRecoveryEnabled && (
          <Link
            href="/forgot-password"
            className="text-accent-text underline-offset-4 hover:underline"
          >
            {t("forgot")}
          </Link>
        )}

        <p>
          {t("noAccount")}{" "}
          <Link
            href="/register"
            className="text-accent-text underline-offset-4 hover:underline"
          >
            {t("register")}
          </Link>
        </p>
      </div>
    </div>
  );
}
