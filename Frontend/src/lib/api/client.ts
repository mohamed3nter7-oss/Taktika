import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import type { SessionResponse } from "@/types/api";

/**
 * Relative by default so requests are same-origin and the refresh cookie
 * (SameSite=Strict, Path=/api/v1/auth) is actually sent. next.config.ts
 * rewrites this prefix to the API. Pointing it at an absolute origin
 * reintroduces exactly the cookie problem the proxy removes.
 */
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api/v1";

const REFRESH_PATH = "/auth/refresh";

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

/**
 * A second, deliberately bare instance for the refresh call itself. It carries
 * no interceptors, so a 401 from the refresh endpoint can never re-enter the
 * handler below and start a loop.
 */
const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// ---------------------------------------------------------------------------
// Access token
// ---------------------------------------------------------------------------

/**
 * In memory only, never localStorage or a readable cookie (CLAUDE.md §9): a
 * 15-minute token that an XSS cannot lift is the entire point of pairing it
 * with an httpOnly refresh cookie.
 *
 * This lives here rather than in a Zustand store because it is transport
 * state. stores/auth-store.ts subscribes to these setters; it does not replace
 * them, so there is still exactly one place the token is held.
 */
let accessToken: string | null = null;

export function setAccessToken(token: string | null): void {
  accessToken = token;
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function clearAccessToken(): void {
  accessToken = null;
}

// ---------------------------------------------------------------------------
// Refresh coordination
// ---------------------------------------------------------------------------

/** Marks a request that has already consumed its one retry. */
type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

/**
 * The single in-flight refresh, shared by every caller.
 *
 * This must be shared rather than per-caller because the backend rotates the
 * refresh token on every use and treats reuse of a rotated one as a breach,
 * revoking the whole family (CLAUDE.md §9). Two concurrent refreshes — two
 * 401s at once, or a 401 landing while the app's boot refresh is still in
 * flight — would therefore log the user out instead of recovering them.
 */
let refreshInFlight: Promise<string | null> | null = null;

async function performRefresh(): Promise<string | null> {
  try {
    const { data } = await refreshClient.post<SessionResponse>(REFRESH_PATH);
    setAccessToken(data.accessToken);
    return data.accessToken;
  } catch {
    // Unknown, expired and reused all come back as one uniform 401 by design;
    // there is nothing to distinguish here and nothing to retry.
    clearAccessToken();
    return null;
  }
}

function refreshOnce(): Promise<string | null> {
  refreshInFlight ??= performRefresh().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

/**
 * Refresh WITHOUT the logout redirect, for the two callers that must handle
 * failure themselves:
 *
 *  - the app boot, where a failure just means "nobody is signed in" — bouncing
 *    an anonymous visitor from the landing page to /login would be absurd;
 *  - the mandatory refresh after profile completion, where the access token
 *    still carries PENDING_PROFILE until it is reissued.
 *
 * Returns the new token, or null if there is no valid session.
 */
export function requestSessionRefresh(): Promise<string | null> {
  return refreshOnce();
}

/**
 * Drops auth state and sends the user to login, preserving the active locale.
 * With `localePrefix: "as-needed"` English is unprefixed and Arabic is not.
 */
function logoutAndRedirect(): void {
  clearAccessToken();

  if (typeof window === "undefined") return;

  const [, maybeLocale] = window.location.pathname.split("/");
  const loginPath = maybeLocale === "ar" ? "/ar/login" : "/login";

  // Don't bounce a failed login page into itself.
  if (window.location.pathname === loginPath) return;

  window.location.assign(loginPath);
}

// ---------------------------------------------------------------------------
// Interceptors
// ---------------------------------------------------------------------------

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
});

/**
 * Exactly one silent refresh-and-retry per request, then log out
 * (CLAUDE.md §9). The `_retry` flag is what makes "exactly one" true: a
 * request that fails again after its retry falls straight through to logout.
 *
 * Note for callers: the backend's error envelope is
 * `{ success: false, error: { code, message, ... } }`. Render a translation
 * keyed off the stable `code` — never `error.message`, which is an
 * English-only dev string and would leak English to Arabic users (PRD §9.12).
 * lib/api/errors.ts does that unwrapping; nothing else should.
 */
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined;

    if (error.response?.status !== 401 || !original) {
      return Promise.reject(error);
    }

    // The refresh call itself failed, or this request already had its retry.
    if (original._retry || original.url?.includes(REFRESH_PATH)) {
      logoutAndRedirect();
      return Promise.reject(error);
    }

    original._retry = true;

    // Joins the in-flight refresh if there is one, starts it if there is not.
    const token = await refreshOnce();

    if (!token) {
      logoutAndRedirect();
      return Promise.reject(error);
    }

    original.headers.set("Authorization", `Bearer ${token}`);
    return api(original as AxiosRequestConfig);
  },
);

export default api;
