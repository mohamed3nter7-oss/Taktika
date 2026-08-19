import { create } from "zustand";
import { getMe, login as loginRequest, logout as logoutRequest } from "@/lib/api/auth";
import { requestSessionRefresh, setAccessToken } from "@/lib/api/client";
import type { MeResponse, UserStatus } from "@/types/api";

/* ===========================================================================
 * Session state.
 *
 * The access token itself is NOT here — it stays in the module variable inside
 * lib/api/client.ts, which this store drives through setAccessToken. Two copies
 * of a credential is one too many, and the transport layer is the thing that
 * has to read it on every request.
 *
 * What lives here is what the UI renders and routes on: whether we know yet,
 * who it is, and what their account status allows.
 * =========================================================================== */

export type AuthPhase =
  /** Before the boot refresh has resolved — nobody may route on this. */
  | "loading"
  | "authenticated"
  | "anonymous";

interface AuthState {
  phase: AuthPhase;
  user: MeResponse | null;
  /** Guards against StrictMode's double-invoked effects re-running the boot. */
  bootstrapped: boolean;

  bootstrap: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<MeResponse>;
  signOut: () => Promise<void>;
  /** Re-reads /auth/me, e.g. after profile completion flips status to ACTIVE. */
  reloadUser: () => Promise<MeResponse | null>;
}

let bootstrapPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  phase: "loading",
  user: null,
  bootstrapped: false,

  /**
   * The app boots by asking for a fresh access token: the old one lived in
   * memory and died with the last page load, while the refresh cookie survived.
   *
   * A failure here is the ordinary case, not an error — it means nobody is
   * signed in. That is why this path uses requestSessionRefresh, which does not
   * redirect: bouncing an anonymous visitor off the landing page would be absurd.
   */
  bootstrap: async () => {
    if (get().bootstrapped) return;
    bootstrapPromise ??= (async () => {
      const token = await requestSessionRefresh();

      if (!token) {
        set({ phase: "anonymous", user: null, bootstrapped: true });
        return;
      }

      try {
        const user = await getMe();
        set({ phase: "authenticated", user, bootstrapped: true });
      } catch {
        // Token accepted but the identity call failed. Treat as signed out
        // rather than leaving a half-session that renders as authenticated.
        setAccessToken(null);
        set({ phase: "anonymous", user: null, bootstrapped: true });
      }
    })().finally(() => {
      bootstrapPromise = null;
    });

    return bootstrapPromise;
  },

  signIn: async (email, password) => {
    await loginRequest({ email, password });
    // Login returns only a token; the user record needs its own call.
    const user = await getMe();
    set({ phase: "authenticated", user, bootstrapped: true });
    return user;
  },

  signOut: async () => {
    try {
      await logoutRequest();
    } finally {
      set({ phase: "anonymous", user: null, bootstrapped: true });
    }
  },

  reloadUser: async () => {
    try {
      const user = await getMe();
      set({ phase: "authenticated", user });
      return user;
    } catch {
      setAccessToken(null);
      set({ phase: "anonymous", user: null });
      return null;
    }
  },
}));

/** Convenience for the guard, which routes on status and nothing else. */
export function selectStatus(state: {
  user: MeResponse | null;
}): UserStatus | null {
  return state.user?.status ?? null;
}
