"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Building2,
  UserCheck,
  Moon,
  Sun,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { PlatformRole } from "@ayursetu/types";
import { useAdminStore, DEMO_ORGANIZATIONS } from "@/stores/admin-store";
import { Breadcrumbs } from "./breadcrumbs";
import { adminLogout } from "@/lib/admin-auth";

const ROLE_OPTIONS: { label: string; role: PlatformRole }[] = [
  { label: "Super Admin", role: PlatformRole.SUPER_ADMIN },
  { label: "Regulatory Admin", role: PlatformRole.REGULATORY_ADMIN },
  { label: "Marketplace Admin", role: PlatformRole.MARKETPLACE_ADMIN },
  { label: "Compliance Officer", role: PlatformRole.COMPLIANCE_OFFICER },
  { label: "Senior Consultant", role: PlatformRole.SENIOR_CONSULTANT },
  { label: "Vaidya Reviewer", role: PlatformRole.VAIDYA },
  { label: "Manufacturer Ops", role: PlatformRole.MANUFACTURER_ADMIN },
  { label: "Distributor Ops", role: PlatformRole.DISTRIBUTOR_ADMIN },
];

export function AdminHeader() {
  const {
    activeRole,
    setActiveRole,
    activeOrgId,
    setActiveOrgId,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    theme,
    toggleTheme,
    user,
  } = useAdminStore();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Click outside listener for dropdowns
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left side: Breadcrumbs and Search */}
      <div className="flex items-center gap-6 flex-1 min-w-0">
        <Breadcrumbs />

        <div className="relative max-w-xs w-full hidden md:block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search cases, licenses, SKUs..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full rounded-md border border-slate-200 pl-9 pr-4 py-1.5 text-xs outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-slate-50/50"
          />
        </div>
      </div>

      {/* Right side: Tenant Switcher, Role Simulator, Notifications, Profile */}
      <div className="flex items-center gap-3">
        {/* Tenant Context Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1 rounded-md border border-slate-200/80">
          <Building2 className="h-3.5 w-3.5 text-slate-500" />
          <select
            value={activeOrgId}
            onChange={(e) => setActiveOrgId(e.target.value)}
            className="text-xs bg-transparent border-0 outline-none text-slate-700 font-medium cursor-pointer"
            aria-label="Select organization context"
          >
            {DEMO_ORGANIZATIONS.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </div>

        {/* Role Simulator Switcher */}
        <div className="hidden sm:flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/80">
          <UserCheck className="h-3.5 w-3.5 text-emerald-700" />
          <select
            value={activeRole}
            onChange={(e) => setActiveRole(e.target.value as PlatformRole)}
            className="text-xs bg-transparent border-0 outline-none text-emerald-900 font-semibold cursor-pointer"
            aria-label="Switch active role view"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt.role} value={opt.role}>
                Role: {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4 text-amber-500" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="View notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white shadow-xl z-50 overflow-hidden">
              <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900 text-sm">
                    Operational Alerts
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-800">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-emerald-700 hover:underline font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No active notifications.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3 text-xs flex gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${
                        !n.read ? "bg-emerald-50/20" : ""
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {n.type === "critical" && (
                          <ShieldAlert className="h-4 w-4 text-red-600" />
                        )}
                        {n.type === "warning" && (
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                        )}
                        {n.type === "success" && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        )}
                        {n.type === "info" && (
                          <Info className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-900 truncate">
                          {n.title}
                        </div>
                        <div className="text-slate-600 mt-0.5 line-clamp-2">
                          {n.description}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {n.timestamp}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="h-7 w-7 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
              {user.name
                .split(/\s+/)
                .filter((w) => w && !/^dr\.?$/i.test(w))
                .slice(0, 2)
                .map((w) => w[0]!.toUpperCase())
                .join("") || "AS"}
            </div>
            <div className="hidden sm:block text-left text-xs">
              <div className="font-semibold text-slate-900 leading-tight">
                {user.name}
              </div>
              <div className="text-[10px] text-slate-500">{activeRole}</div>
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-xl z-50 p-1.5">
              <div className="px-3 py-2 border-b border-slate-100 text-xs">
                <div className="font-semibold text-slate-900">{user.name}</div>
                <div className="text-slate-500 truncate">{user.email}</div>
              </div>

              <div className="py-1 text-xs">
                <Link
                  href="http://localhost:3000"
                  target="_blank"
                  className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-slate-50 text-slate-700"
                >
                  <span>Public Marketplace</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </Link>
                <Link
                  href="/settings"
                  className="flex items-center px-3 py-2 rounded-md hover:bg-slate-50 text-slate-700"
                >
                  Account &amp; Security
                </Link>
              </div>

              <div className="pt-1 border-t border-slate-100">
                <button
                  type="button"
                  onClick={async () => {
                    await adminLogout();
                    window.location.href = "/login";
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-red-600 hover:bg-red-50 text-xs font-medium"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

