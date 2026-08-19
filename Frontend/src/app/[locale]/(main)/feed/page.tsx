"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { LocaleToggle } from "@/components/ui/LocaleToggle";
import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth-store";

/**
 * Placeholder feed.
 *
 * The feed itself is out of scope for this step, but registration and login
 * both end here, so something has to exist or the flow cannot be walked end to
 * end. It renders the raw GET /auth/me payload on purpose: that is the cheapest
 * possible proof that the boot refresh, the access token, the status
 * transition and the profile completion all actually worked.
 *
 * Delete this whole file when the real feed lands.
 */
export default function FeedPage() {
  const t = useTranslations("feed");
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const [signingOut, setSigningOut] = useState(false);

  if (!user) return null;

  async function onSignOut() {
    setSigningOut(true);
    await signOut();
    router.replace("/");
  }

  return (
    <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-5 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <LocaleToggle />
        <Button variant="secondary" onClick={onSignOut} loading={signingOut}>
          {t("signOut")}
        </Button>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-text">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-muted">{t("subtitle")}</p>

      <section className="mt-8 rounded-lg border border-border bg-surface p-6">
        <h2 className="text-xs font-medium uppercase tracking-wide text-faint">
          {t("sessionHeading")}
        </h2>
        <p className="mt-2 text-lg font-medium text-text">{user.fullName}</p>
        <p className="text-sm text-muted">{user.email}</p>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="text-faint">role</dt>
            <dd className="text-text">{user.role}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-faint">status</dt>
            <dd className="text-accent-text">{user.status}</dd>
          </div>
        </dl>
      </section>

      {/* Verification gates posting and messaging, not profile completion, so
        * an unverified account can legitimately be sitting here. */}
      <div className="mt-4">
        <Alert tone={user.emailVerifiedAt ? "success" : "warning"}>
          {user.emailVerifiedAt ? t("verifiedYes") : t("verifiedNo")}
        </Alert>
      </div>

      <section className="mt-8">
        <h2 className="text-xs font-medium uppercase tracking-wide text-faint">
          {t("rawHeading")}
        </h2>
        <pre className="mt-2 overflow-x-auto rounded-md border border-border bg-bg-elevated p-4 text-xs text-muted">
          {JSON.stringify(user, null, 2)}
        </pre>
      </section>
    </main>
  );
}
