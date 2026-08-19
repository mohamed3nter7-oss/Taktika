import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * Where the NestJS API actually listens. Server-side only — it must NOT be
 * NEXT_PUBLIC_*, because the browser never talks to it directly.
 */
const API_PROXY_TARGET = process.env.API_PROXY_TARGET ?? "http://localhost:3000";

const nextConfig: NextConfig = {
  // This app lives in a monorepo next to backend/, which has its own lockfile.
  // Pinning the root stops Next from walking up and inferring the wrong one.
  turbopack: {
    root: __dirname,
  },

  /**
   * Same-origin proxy to the API (CLAUDE.md §9, "the SameSite trap").
   *
   * The refresh cookie is `httpOnly; Secure; SameSite=Strict; Path=/api/v1/auth`.
   * Routing every API call through the Next origin means the browser treats it
   * as first-party, so the cookie is sent and set without CORS being involved
   * at all — and without weakening SameSite or the CORS allowlist to "fix" a
   * cookie that never arrives, which is the failure this exists to prevent.
   *
   * The path is preserved verbatim (`/api/v1/...` → `/api/v1/...`) because the
   * cookie's Path attribute is an exact prefix match: rewriting to a different
   * prefix would silently stop the cookie being sent to /auth/refresh.
   */
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${API_PROXY_TARGET}/api/v1/:path*`,
      },
    ];
  },
};

// Picks up src/i18n/request.ts by convention — no path argument needed.
export default createNextIntlPlugin()(nextConfig);
