"use client";

import { useTranslations } from "next-intl";
import { Spinner } from "@/components/ui/Spinner";
import { useAuthGuard } from "@/components/auth/useAuthGuard";

/**
 * The authenticated shell.
 *
 * One guard call protects everything under (main). It has to be a client
 * layout: the refresh cookie is scoped to Path=/api/v1/auth and never reaches a
 * Next page request, so the server genuinely cannot tell who this is — a
 * middleware check would be theatre.
 *
 * Children do not render until the requirement is met, so a protected page
 * never flashes its content at someone being redirected away from it.
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("guard");
  const { ready, checking } = useAuthGuard("ACTIVE");

  if (!ready) {
    return (
      <div
        className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center"
        aria-live="polite"
      >
        <Spinner className="size-6 text-accent" />
        <p className="text-sm text-muted">
          {checking ? t("checking") : t("redirecting")}
        </p>
      </div>
    );
  }

  return <div className="flex min-h-dvh flex-col">{children}</div>;
}
