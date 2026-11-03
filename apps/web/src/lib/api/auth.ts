import { apiGet, apiPatch, apiPost } from "@ayursetu/utils";
import { webApiClient } from "./client";
import { useAuthStore, type UserProfile } from "@/stores/auth-store";

export interface AuthUser extends UserProfile {
  firstName: string;
  lastName: string;
  phone: string | null;
  status: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  organizationId: string | null;
  organizationName: string | null;
}

interface SessionResponse {
  accessToken: string;
  expiresIn: number;
  user: AuthUser;
}

export interface OtpRequestResult {
  sent: boolean;
  message: string;
  expiresInSeconds: number;
  resendAfterSeconds: number;
  /** Only returned by non-production APIs, for testing without real email/SMS. */
  devCode?: string;
}

export type OtpPurpose = "LOGIN" | "VERIFY" | "RESET";

/** Seller roles complete the fuller onboarding at /manufacturers/register instead. */
export type AccountType = "CUSTOMER" | "DISTRIBUTOR";

function startSession(res: SessionResponse) {
  useAuthStore.getState().login({ user: res.user, accessToken: res.accessToken });
  return res.user;
}

export async function loginWithPassword(identifier: string, password: string, rememberMe: boolean) {
  return startSession(await apiPost<SessionResponse>(webApiClient, "/auth/login", { identifier, password, rememberMe }));
}

export async function registerAccount(payload: {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  accountType: AccountType;
}) {
  const res = await apiPost<SessionResponse & { verification: { identifier: string; devCode?: string } }>(
    webApiClient,
    "/auth/register",
    { ...payload, rememberMe: true },
  );
  startSession(res);
  return res;
}

export function requestOtp(identifier: string, purpose: OtpPurpose) {
  return apiPost<OtpRequestResult>(webApiClient, "/auth/otp/request", { identifier, purpose });
}

export async function loginWithOtp(identifier: string, code: string, rememberMe: boolean) {
  return startSession(await apiPost<SessionResponse>(webApiClient, "/auth/otp/login", { identifier, code, rememberMe }));
}

export async function verifyContact(identifier: string, code: string) {
  const res = await apiPost<{ verified: boolean; user: AuthUser }>(webApiClient, "/auth/verify", { identifier, code });
  if (useAuthStore.getState().isAuthenticated) useAuthStore.getState().updateUser(res.user);
  return res;
}

export function resetPassword(identifier: string, code: string, newPassword: string) {
  return apiPost<{ success: boolean; message: string }>(webApiClient, "/auth/password/reset", {
    identifier,
    code,
    newPassword,
  });
}

export async function fetchMe() {
  const user = await apiGet<AuthUser>(webApiClient, "/auth/me");
  useAuthStore.getState().updateUser(user);
  return user;
}

export async function logout() {
  try {
    await apiPost(webApiClient, "/auth/logout");
  } finally {
    useAuthStore.getState().logout();
  }
}

/** Only allow same-site relative redirects after login, to avoid open-redirects via ?next=. */
export function safeNextPath(next: string | null | undefined, fallback = "/account") {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

export async function updateProfile(payload: { fullName?: string; mobile?: string }) {
  const user = await apiPatch<AuthUser>(webApiClient, "/auth/me", payload);
  useAuthStore.getState().updateUser(user);
  return user;
}
