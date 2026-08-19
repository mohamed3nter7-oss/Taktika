import api, { requestSessionRefresh, setAccessToken } from "./client";
import type {
  CompleteProfileRequest,
  CompleteProfileResponse,
  LoginRequest,
  MeResponse,
  RegisterRequest,
  RegisterResponse,
  SessionResponse,
  VerifyEmailResponse,
} from "@/types/api";

/* ===========================================================================
 * Typed wrappers for the auth surface. Components call these; nothing calls
 * axios or fetch directly, so the token, the retry policy and the error
 * envelope stay in one place.
 * =========================================================================== */

/** 201 → status PENDING_VERIFICATION. No token is issued: the user is not signed in. */
export async function register(
  body: RegisterRequest,
): Promise<RegisterResponse> {
  const { data } = await api.post<RegisterResponse>("/auth/register", body);
  return data;
}

/**
 * The token is a JWT sent in the BODY — this is a POST, not a GET with a query
 * string, even though the user arrives via a link carrying `?token=`.
 * 200 → status PENDING_PROFILE. A second click is 409 EMAIL_ALREADY_VERIFIED,
 * which the UI treats as success (PRD §9.1 edge cases).
 */
export async function verifyEmail(token: string): Promise<VerifyEmailResponse> {
  const { data } = await api.post<VerifyEmailResponse>("/auth/verify-email", {
    token,
  });
  return data;
}

/** 200 → { accessToken, expiresIn } plus the rotated refresh cookie. No user object. */
export async function login(body: LoginRequest): Promise<SessionResponse> {
  const { data } = await api.post<SessionResponse>("/auth/login", body);
  setAccessToken(data.accessToken);
  return data;
}

export async function logout(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } finally {
    // The cookie is revoked server-side; drop the access token whatever
    // happened, so a failed logout never leaves a usable session behind.
    setAccessToken(null);
  }
}

/**
 * The only endpoint that returns the caller's email. Reachable while
 * PENDING_PROFILE — it carries @AllowIncompleteProfile() — which is what lets
 * the guard read an authoritative status before deciding where to send someone.
 */
export async function getMe(): Promise<MeResponse> {
  const { data } = await api.get<MeResponse>("/auth/me");
  return data;
}

/**
 * MANDATORY after completion: the access token in memory still carries
 * PENDING_PROFILE, and every subsequent request would 403 PROFILE_INCOMPLETE
 * until it is reissued. The backend controller documents this as the client's
 * responsibility.
 */
export async function completeProfile(
  body: CompleteProfileRequest,
): Promise<CompleteProfileResponse> {
  const { data } = await api.post<CompleteProfileResponse>(
    "/auth/register/profile",
    body,
  );
  await requestSessionRefresh();
  return data;
}

/* ---------------------------------------------------------------------------
 * Not yet implemented server-side.
 *
 * These three paths do not exist in backend/src — they are written to the
 * contract in PRD §9.1 so the screens are complete and light up the day the
 * endpoints ship. They are unreachable in the UI while
 * NEXT_PUBLIC_PASSWORD_RECOVERY is off (see lib/features.ts).
 * ------------------------------------------------------------------------- */

export async function forgotPassword(email: string): Promise<void> {
  await api.post("/auth/forgot-password", { email });
}

export async function resetPassword(
  token: string,
  password: string,
): Promise<void> {
  await api.post("/auth/reset-password", { token, password });
}

export async function resendVerification(email: string): Promise<void> {
  await api.post("/auth/resend-verification", { email });
}
