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
 * THE PASSWORD IS NEVER STORED. It lives in react-hook-form state for exactly
 * as long as the step-1 form is mounted. Returning to step 1 therefore requires
 * retyping it, which is the correct trade: sessionStorage is readable by any
 * script on the origin, and a password sitting there for the length of a signup
 * is a real exposure to avoid a minor inconvenience.
 * =========================================================================== */

export interface RegistrationDraft {
  /**
   * Held as a value, never written as a literal at the call site. The wizard
   * seeds it and every consumer reads it, so the role-selection step that lands
   * with the other five roles writes this same field and nothing else changes.
   */
  role: UserRole;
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
  /** Set once step 1 succeeds — the verify screen and the inline login read it. */
  submittedEmail: string | null;
  hydrated: boolean;

  patchDraft: (patch: Partial<RegistrationDraft>) => void;
  markSubmitted: (email: string) => void;
  reset: () => void;
  /** Called once by the persist middleware when sessionStorage has been read. */
  setHydrated: () => void;
}

const EMPTY_DRAFT: RegistrationDraft = {
  role: "PLAYER",
  email: "",
  fullName: "",
  dateOfBirth: "",
  countryId: null,
  cityId: null,
  headline: "",
  bio: "",
};

export const useRegistrationDraft = create<DraftState>()(
  persist(
    (set) => ({
      draft: EMPTY_DRAFT,
      submittedEmail: null,
      hydrated: false,

      patchDraft: (patch) =>
        set((state) => ({ draft: { ...state.draft, ...patch } })),

      markSubmitted: (email) => set({ submittedEmail: email }),

      reset: () => set({ draft: EMPTY_DRAFT, submittedEmail: null }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "taktika.registration-draft",
      storage: createJSONStorage(() => sessionStorage),
      // The password is not in this list, and must never be added to it.
      partialize: (state) => ({
        draft: state.draft,
        submittedEmail: state.submittedEmail,
      }),
      // Server-rendered markup has no sessionStorage, so the first client paint
      // must match it. Components wait on this flag before rendering draft
      // values rather than hydrating into different content.
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
