"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth-store";
import type { UserStatus } from "@/types/api";

/* ===========================================================================
 * Route protection, in one place.
 *
 * It has to be client-side. The refresh cookie is httpOnly and scoped to
 * Path=/api/v1/auth, so it is never sent with a Next page request, and the
 * access token lives in memory — proxy.ts therefore has no auth signal to read
 * and cannot gate anything. Rather than fake a check in middleware, the check
 * lives where the state actually is.
 *
 * Two layouts consume this and nothing else does. Scattering per-page status
 * conditionals is exactly what this exists to prevent.
 * =========================================================================== */

export type GuardRequirement = Extract<UserStatus, "ACTIVE" | "PENDING_PROFILE">;

const PROFILE_STEP = "/register/profile";
const HOME_AFTER_LOGIN = "/feed";
const LOGIN = "/login";

interface GuardResult {
  /** True only when the requirement is met. Render nothing else until it is. */
  ready: boolean;
  /** True while the boot refresh is still resolving. */
  checking: boolean;
}

export function useAuthGuard(require: GuardRequirement): GuardResult {
  const router = useRouter();
  const pathname = usePathname();
  const phase = useAuthStore((state) => state.phase);
  const status = useAuthStore((state) => state.user?.status ?? null);

  useEffect(() => {
    if (phase === "loading") return;

    if (phase === "anonymous") {
      // Preserve where they were headed so login can finish the journey.
      const next = encodeURIComponent(pathname);
      router.replace(`${LOGIN}?next=${next}`);
      return;
    }

    if (status === require) return;

    // A PENDING_PROFILE user is blocked from everything but completion — the
    // backend enforces the same rule with 403 PROFILE_INCOMPLETE, so sending
    // them anywhere else would only produce an error page.
    if (status === "PENDING_PROFILE") {
      router.replace(PROFILE_STEP);
      return;
    }

    if (status === "ACTIVE") {
      router.replace(HOME_AFTER_LOGIN);
      return;
    }

    // SUSPENDED or DELETED should be unreachable — login rejects both — but a
    // status that satisfies nothing must not leave someone on a blank screen.
    router.replace(LOGIN);
  }, [phase, status, require, router, pathname]);

  return {
    ready: phase === "authenticated" && status === require,
    checking: phase === "loading",
  };
}
