"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth-store";

/**
 * Boots the session exactly once per page load.
 *
 * The access token lives in memory and therefore died with the last page load,
 * while the refresh cookie survived it. So the first thing the app does is ask
 * for a new access token; whether that succeeds is what decides between
 * "signed in" and "anonymous".
 *
 * Mounted at the locale layout, above every route including the landing page.
 * An anonymous visitor costs one background 401, which the 30-per-15-minutes
 * refresh throttle absorbs, and nothing on screen waits for it — the landing
 * page is static and renders before this resolves.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const bootstrap = useAuthStore((state) => state.bootstrap);

  useEffect(() => {
    // bootstrap() is idempotent: StrictMode invokes this effect twice in
    // development, and a second refresh would rotate the token again and trip
    // the backend's reuse detection.
    void bootstrap();
  }, [bootstrap]);

  return <>{children}</>;
}
