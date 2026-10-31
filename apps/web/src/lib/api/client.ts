import { createApiClient } from "@ayursetu/utils";
import { useAuthStore } from "@/stores/auth-store";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

let refreshInFlight: Promise<string | null> | null = null;

/**
 * Exchanges the httpOnly refresh cookie for a new access token.
 * Uses fetch rather than the axios instance so a failed refresh can't recurse into the 401 handler.
 */
export function refreshAccessToken(): Promise<string | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  refreshInFlight ??= fetch(`${API_BASE}/auth/refresh`, { method: "POST", credentials: "include" })
    .then(async (res) => {
      if (!res.ok) return null;
      const body = await res.json();
      const data = body?.data ?? body;
      if (!data?.accessToken) return null;
      useAuthStore.getState().login({ user: data.user, accessToken: data.accessToken });
      return data.accessToken as string;
    })
    .catch(() => null)
    .finally(() => {
      refreshInFlight = null;
    });
  return refreshInFlight;
}

export const webApiClient = createApiClient({
  baseURL: API_BASE,
  timeout: 8000,
  enableCorrelationIds: true,
  withCredentials: true,
  getAccessToken: () => useAuthStore.getState().accessToken,
  getOrganizationId: () => useAuthStore.getState().activeTenantId,
  onRefreshToken: refreshAccessToken,
  onAuthFailure: () => useAuthStore.getState().logout(),
});
