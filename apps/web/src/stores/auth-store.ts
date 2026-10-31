import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface UserProfile {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string | null;
  phoneNumber?: string;
  role: string;
  status?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  organizationId?: string | null;
  organizationName?: string | null;
  avatarUrl?: string;
  isVerified?: boolean;
  isAyushOfficer?: boolean;
  isManufacturer?: boolean;
}

export interface AuthState {
  // State
  user: UserProfile | null;
  accessToken: string | null;
  refreshToken: string | null;
  activeTenantId: string | null;
  permissions: string[];
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  login: (payload: {
    user: UserProfile;
    accessToken: string;
    refreshToken?: string;
    permissions?: string[];
    activeTenantId?: string | null;
  }) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  setTokens: (accessToken: string, refreshToken?: string | null) => void;
  setActiveTenantId: (tenantId: string | null) => void;
  setPermissions: (permissions: string[]) => void;
  setLoading: (loading: boolean) => void;

  // Permission evaluation helpers
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      activeTenantId: null,
      permissions: [],
      isAuthenticated: false,
      isLoading: false,

      login: (payload) => {
        set({
          user: payload.user,
          accessToken: payload.accessToken,
          refreshToken: payload.refreshToken ?? null,
          activeTenantId: payload.activeTenantId ?? payload.user.organizationId ?? null,
          permissions: payload.permissions ?? [],
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          activeTenantId: null,
          permissions: [],
          isAuthenticated: false,
          isLoading: false,
        });
      },

      updateUser: (updates) => {
        const currentUser = get().user;
        if (!currentUser) return;
        set({ user: { ...currentUser, ...updates } });
      },

      setTokens: (accessToken, refreshToken) => {
        set((state) => ({
          accessToken,
          refreshToken: refreshToken !== undefined ? refreshToken : state.refreshToken,
          isAuthenticated: Boolean(accessToken),
        }));
      },

      setActiveTenantId: (tenantId) => {
        set({ activeTenantId: tenantId });
      },

      setPermissions: (permissions) => {
        set({ permissions });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      hasPermission: (permission) => {
        const currentPerms = get().permissions;
        return currentPerms.includes("*") || currentPerms.includes(permission);
      },

      hasAnyPermission: (permissions) => {
        const currentPerms = get().permissions;
        if (currentPerms.includes("*")) return true;
        return permissions.some((p) => currentPerms.includes(p));
      },

      hasAllPermissions: (permissions) => {
        const currentPerms = get().permissions;
        if (currentPerms.includes("*")) return true;
        return permissions.every((p) => currentPerms.includes(p));
      },
    }),
    {
      name: "ayursetu_auth_session",
      version: 2,
      migrate: (persisted) => {
        const { accessToken: _a, refreshToken: _r, ...rest } = (persisted || {}) as Record<string, unknown>;
        return rest as unknown as AuthState;
      },
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? window.localStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            },
      ),
      // Tokens stay in memory only: the access token is re-issued from the httpOnly refresh cookie
      // after a reload, so nothing usable by an XSS payload is written to localStorage.
      partialize: (state) => ({
        user: state.user,
        activeTenantId: state.activeTenantId,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);

