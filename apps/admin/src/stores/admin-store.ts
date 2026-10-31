import { create } from "zustand";
import { PlatformRole } from "@ayursetu/types";

export interface AdminNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: "warning" | "info" | "success" | "critical";
  link?: string;
}

export interface OrganizationContext {
  id: string;
  name: string;
  type: string;
  licenseNumber?: string;
}

export const DEMO_ORGANIZATIONS: OrganizationContext[] = [
  { id: "all", name: "All Organizations (Platform Scope)", type: "PLATFORM" },
  { id: "org-1", name: "Himalaya Wellness Company", type: "MANUFACTURER", licenseNumber: "AYUSH/MFG/2026/001" },
  { id: "org-2", name: "Kerala Ayurveda Limited", type: "MANUFACTURER", licenseNumber: "AYUSH/MFG/2026/002" },
  { id: "org-3", name: "Dabur India Limited", type: "MANUFACTURER", licenseNumber: "AYUSH/MFG/2026/003" },
  { id: "org-4", name: "Sahyadri Herbals & Extracts", type: "BRAND_OWNER", licenseNumber: "AYUSH/LOAN/2026/011" },
  { id: "org-5", name: "Vanaushadhi Labs Pvt Ltd", type: "MANUFACTURER", licenseNumber: "AYUSH/MFG/2026/005" },
];

interface AdminState {
  // Sidebar state
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Active Role switcher (for simulation & access control)
  activeRole: PlatformRole;
  setActiveRole: (role: PlatformRole) => void;

  // Active Tenant / Organization context
  activeOrgId: string;
  setActiveOrgId: (orgId: string) => void;

  // Notifications
  notifications: AdminNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;

  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;

  // Active user profile
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
  };
  setUser: (user: AdminState["user"]) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  isSidebarCollapsed: false,
  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),

  activeRole: PlatformRole.SUPER_ADMIN,
  setActiveRole: (role) => set({ activeRole: role }),

  activeOrgId: "all",
  setActiveOrgId: (orgId) => set({ activeOrgId: orgId }),

  notifications: [
    {
      id: "notif-1",
      title: "Schedule E1 Poison Warning Triggered",
      description: "Batch #VANA-B3 contains Vatsanabha (Aconitum). Rule 161 warning label audit required.",
      timestamp: "10 minutes ago",
      read: false,
      type: "critical",
      link: "/moderation",
    },
    {
      id: "notif-2",
      title: "Manufacturing License Application Submitted",
      description: "Sahyadri Herbals filed ASU Manufacturing Form 24-D with 8 formulation dossiers.",
      timestamp: "45 minutes ago",
      read: false,
      type: "warning",
      link: "/cases",
    },
    {
      id: "notif-3",
      title: "COA Cryptographic Integrity Verified",
      description: "Certificate of Analysis for Ashwagandha 500mg (Batch #AYU-2026-B1) sealed on SHA-256 chain.",
      timestamp: "2 hours ago",
      read: false,
      type: "success",
      link: "/audit",
    },
    {
      id: "notif-4",
      title: "Distributor Network KYC Pending",
      description: "South India Herbal Distributors uploaded GSTIN and Drugs Form 20-B for wholesale clearance.",
      timestamp: "4 hours ago",
      read: true,
      type: "info",
      link: "/verifications",
    },
  ],
  markNotificationAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
  markAllNotificationsAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  clearNotifications: () => set({ notifications: [] }),

  theme: "light",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),

  user: {
    id: "",
    name: "",
    email: "",
  },
  setUser: (user) => set({ user }),
}));

