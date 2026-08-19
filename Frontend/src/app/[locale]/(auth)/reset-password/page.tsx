import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Spinner } from "@/components/ui/Spinner";
import { ResetPasswordScreen } from "./ResetPasswordScreen";

export async function generateMetadata() {
  const t = await getTranslations("auth.reset");
  return { title: t("title") };
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-10">
          <Spinner className="size-6 text-accent" />
        </div>
      }
    >
      <ResetPasswordScreen />
    </Suspense>
  );
}
