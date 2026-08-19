"use client";

import { useEffect } from "react";
import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth-store";

/**
 * Sends a signed-in visitor off the landing page.
 *
 * A client island rather than a server redirect, and deliberately so: the
 * refresh cookie never reaches a Next page request, so the server cannot know
 * who this is. Doing it here keeps the page itself static and crawlable, which
 * is the entire reason the landing page exists.
 *
 * Renders nothing, and never blocks the page: an anonymous visitor — the
 * overwhelming majority — sees the landing page immediately either way.
 */
export function RedirectWhenSignedIn() {
  const router = useRouter();
  const phase = useAuthStore((state) => state.phase);
  const status = useAuthStore((state) => state.user?.status ?? null);

  useEffect(() => {
    if (phase !== "authenticated") return;
    // An unfinished profile goes to the step that unblocks the account, not to
    // a feed the backend would refuse with 403 PROFILE_INCOMPLETE.
    router.replace(status === "PENDING_PROFILE" ? "/register/profile" : "/feed");
  }, [phase, status, router]);

  return null;
}
