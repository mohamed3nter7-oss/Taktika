import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Spinner } from "@/components/ui/Spinner";
import { LoginScreen } from "./LoginScreen";

export async function generateMetadata() {
  const t = await getTranslations("auth.login");
  return { title: t("title") };
}

/**
 * The screen reads ?next= with useSearchParams, which opts its subtree into
 * dynamic rendering; the boundary keeps that from failing this route's
 * prerender.
 */
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-10">
          <Spinner className="size-6 text-accent" />
        </div>
      }
    >
      <LoginScreen />
    </Suspense>
  );
}
