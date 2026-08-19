import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Spinner } from "@/components/ui/Spinner";
import { VerifyEmailScreen } from "./VerifyEmailScreen";

export async function generateMetadata() {
  const t = await getTranslations("auth.verifyEmail");
  return { title: t("title") };
}

/**
 * The screen reads ?token= with useSearchParams, which opts its subtree into
 * dynamic rendering. The Suspense boundary is what keeps that contained to the
 * screen instead of failing the prerender of this route.
 */
export default async function VerifyEmailPage() {
  const t = await getTranslations("auth.verifyEmail");

  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <Spinner className="size-6 text-accent" />
          <p className="text-sm text-muted">{t("verifying")}</p>
        </div>
      }
    >
      <VerifyEmailScreen />
    </Suspense>
  );
}
