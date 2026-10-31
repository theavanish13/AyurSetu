// Admin console session: access token in memory only, refreshed from the httpOnly
// `ayursetu_admin_rt` cookie (scoped to the API) after a reload.

import { create } from "zustand";
import { PlatformRole } from "@ayursetu/types";
import { useAdminStore } from "@/stores/admin-store";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
export const ADMIN_CLIENT_HEADERS = { "X-Client-Platform": "AyurSetu-Admin" };

/** Readable marker cookie so middleware can redirect signed-out visitors. It grants nothing; the API checks the token. */
const SESSION_MARKER = "ayursetu_admin_session";

export interface AdminUser {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  role: PlatformRole;
}

interface AdminAuthState {
  accessToken: string | null;
  user: AdminUser | null;
  setSession: (accessToken: string, user: AdminUser) => void;
  clear: () => void;
}

export const useAdminAuth = create<AdminAuthState>((set) => ({
  accessToken: null,
  user: null,
  setSession: (accessToken, user) => set({ accessToken, user }),
  clear: () => set({ accessToken: null, user: null }),
}));

function applySession(data: { accessToken: string; user: AdminUser }) {
  useAdminAuth.getState().setSession(data.accessToken, data.user);
  const admin = useAdminStore.getState();
  admin.setActiveRole(data.user.role);
  admin.setUser({ id: data.user.id, name: data.user.name, email: data.user.email });
  document.cookie = `${SESSION_MARKER}=1; path=/; SameSite=Lax`;
  document.cookie = `ayursetu_admin_role=${data.user.role}; path=/; SameSite=Lax`;
}

function clearSession() {
  useAdminAuth.getState().clear();
  document.cookie = `${SESSION_MARKER}=; path=/; max-age=0; SameSite=Lax`;
  document.cookie = `ayursetu_admin_role=; path=/; max-age=0; SameSite=Lax`;
}

async function authFetch(path: string, body?: unknown) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", ...ADMIN_CLIENT_HEADERS },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = json?.error?.message || json?.message || "Sign-in failed. Please try again.";
    throw new Error(Array.isArray(message) ? message.join(", ") : message);
  }
  return json?.data ?? json;
}

export async function adminLogin(identifier: string, password: string, rememberMe: boolean) {
  const data = await authFetch("/auth/login", { identifier, password, rememberMe });
  applySession(data);
  return data.user as AdminUser;
}

let refreshInFlight: Promise<string | null> | null = null;

/** Returns a fresh access token, or null when the admin session is gone. */
export function refreshAdminSession(): Promise<string | null> {
  refreshInFlight ??= authFetch("/auth/refresh")
    .then((data) => {
      applySession(data);
      return data.accessToken as string;
    })
    .catch(() => {
      clearSession();
      return null;
    })
    .finally(() => {
      refreshInFlight = null;
    });
  return refreshInFlight;
}

export async function adminLogout() {
  try {
    await authFetch("/auth/logout");
  } catch {
    // The local session is cleared regardless.
  }
  clearSession();
}

export function redirectToLogin() {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/login")) return;
  const next = encodeURIComponent(window.location.pathname + window.location.search);
  window.location.href = `/login?next=${next}`;
}
