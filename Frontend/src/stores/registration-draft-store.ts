import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { UserRole } from "@/types/api";

/* ===========================================================================
 * The registration draft.
 *
 * Persisted to sessionStorage so back-navigation inside the wizard never loses
 * typed data, and scoped to the tab so a shared machine does not leak a
 * half-finished signup into the next person's session.
 *
 * THE PASSWORD IS NEVER PERSISTED. It lives in this store's IN-MEMORY state
 * only — deliberately absent from `partialize`, which is the same mechanism
 * that decides everything else. Splitting account and identity into separate
 * screens is why it has to live here at all: react-hook-form state dies when
 * the account step unmounts, so back-navigation would otherwise wipe a password
 * the user already typed. Memory is the correct home: sessionStorage is
 * readable by any script on the origin, and a password sitting there for the
 * length of a signup is a real exposure to avoid a minor inconvenience.
 *
 * The consequence is deliberate and handled: a HARD RELOAD loses the password
 * (memory dies with the page) while keeping everything else. The identity step
 * guards on it and bounces back to the account step, where the email prefills
 * from the persisted draft and only the password has to be retyped.
 * =========================================================================== */

export interface RegistrationDraft {
  /**
   * Written by the role step. Null until then — NOT defaulted to a role, so
   * "has the user chosen?" is answerable and the deep-link guard can bounce
   * someone who skipped step 1 rather than silently registering them as
   * whatever the default happened to be.
   */
  role: UserRole | null;
  email: string;
  fullName: string;
  /** ISO calendar date, "1998-04-23". */
  dateOfBirth: string;
  countryId: number | null;
  cityId: number | null;
  headline: string;
  bio: string;
}

interface DraftState {
  draft: RegistrationDraft;
  /**
   * In-memory only. Never added to `partialize` — see the header. Cleared on
   * successful submit and on pagehide.
   */
  password: string;
  /**
   * The one error that has to survive a navigation.
   *
   * Email is typed on the account step but POST /auth/register only fires from
   * the identity step, so a duplicate address comes back 409 EMAIL_TAKEN one
   * step after it was entered. The identity step parks the code here and routes
   * back; the account step attaches it to the email field and clears it. A
   * pre-check endpoint would be the obvious alternative and is not one — it is
   * an account-enumeration vector.
   */
  pendingEmailError: string | null;
  /** Set once registration succeeds — the verify screen reads it. */
  submittedEmail: string | null;
  hydrated: boolean;

  patchDraft: (patch: Partial<RegistrationDraft>) => void;
  setPassword: (password: string) => void;
  clearPassword: () => void;
  setPendingEmailError: (code: string | null) => void;
  markSubmitted: (email: string) => void;
  reset: () => void;
  /** Called once by the persist middleware when sessionStorage has been read. */
  setHydrated: () => void;
}

const EMPTY_DRAFT: RegistrationDraft = {
  role: null,
  email: "",
  fullName: "",
  dateOfBirth: "",
  countryId: null,
  cityId: null,
  headline: "",
  bio: "",
};

/**
 * v1 — the five-step wizard.
 *
 * v0 was the three-step shape, where `role` defaulted to "PLAYER" because there
 * was no role step to write it. Those drafts are sitting in real browsers right
 * now, and carrying one forward would read as "role already chosen": the guard
 * would wave the user straight past step 1 and register them as a player
 * whatever they meant to be. There is nothing worth salvaging in a v0 draft, so
 * the migration discards it and the user starts at step 1.
 */
const PERSIST_VERSION = 1;

export const useRegistrationDraft = create<DraftState>()(
  persist(
    (set) => ({
      draft: EMPTY_DRAFT,
      password: "",
      pendingEmailError: null,
      submittedEmail: null,
      hydrated: false,

      patchDraft: (patch) =>
        set((state) => ({ draft: { ...state.draft, ...patch } })),

      setPassword: (password) => set({ password }),
      clearPassword: () => set({ password: "" }),

      setPendingEmailError: (code) => set({ pendingEmailError: code }),

      markSubmitted: (email) =>
        // The password has done its job; it should not outlive the request.
        set({ submittedEmail: email, password: "", pendingEmailError: null }),

      reset: () =>
        set({
          draft: EMPTY_DRAFT,
          password: "",
          pendingEmailError: null,
          submittedEmail: null,
        }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "taktika.registration-draft",
      version: PERSIST_VERSION,
      storage: createJSONStorage(() => sessionStorage),
      // `password` and `pendingEmailError` are not in this list, and password
      // must never be added to it.
      partialize: (state) => ({
        draft: state.draft,
        submittedEmail: state.submittedEmail,
      }),
      // Anything older than the current shape is dropped rather than reshaped.
      migrate: (persisted, version) => {
        if (version !== PERSIST_VERSION) {
          return { draft: EMPTY_DRAFT, submittedEmail: null };
        }
        return persisted as { draft: RegistrationDraft; submittedEmail: string | null };
      },
      // Server-rendered markup has no sessionStorage, so the first client paint
      // must match it. Components wait on this flag before rendering draft
      // values rather than hydrating into different content — and the step
      // guards must wait on it too, or they bounce everyone on first paint.
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
