"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { PlatformRole } from "@ayursetu/types";
import { useAdminStore } from "@/stores/admin-store";

export default function AdminLoginPage() {
  const router = useRouter();
  const { setActiveRole } = useAdminStore();
  const [email, setEmail] = useState("arvind.varma@ayursetu.gov.in");
  const [password, setPassword] = useState("••••••••••••");
  const [role, setRole] = useState<PlatformRole>(PlatformRole.SUPER_ADMIN);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveRole(role);
    // Set a lightweight mock cookie for middleware validation
    document.cookie = `ayursetu_admin_token=mock-token-${Date.now()}; path=/; max-age=86400`;
    document.cookie = `ayursetu_admin_role=${role}; path=/; max-age=86400`;
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Header Banner */}
        <div className="bg-emerald-900 text-white p-6 sm:p-8 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white font-bold text-xl mb-3 shadow-inner">
            AS
          </div>
          <h1 className="text-xl font-bold">AyurSetu Operations Console</h1>
          <p className="text-xs text-emerald-200/80 mt-1">
            Statutory AYUSH regulatory administration and verified marketplace management.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@ayursetu.gov.in"
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Authorized Operational Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as PlatformRole)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white"
            >
              <option value={PlatformRole.SUPER_ADMIN}>Super Admin (Full Governance)</option>
              <option value={PlatformRole.REGULATORY_ADMIN}>Regulatory Admin (SLA Liaison)</option>
              <option value={PlatformRole.MARKETPLACE_ADMIN}>Marketplace Admin (Catalog &amp; RFQs)</option>
              <option value={PlatformRole.COMPLIANCE_OFFICER}>Compliance Officer (Schedule E1 &amp; GMP)</option>
              <option value={PlatformRole.SENIOR_CONSULTANT}>Senior Consultant (Licensing Dossiers)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            Access Operations Console <ArrowRight className="h-4 w-4" />
          </button>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
            AyurSetu Security: Authorized Government &amp; Enterprise Personnel Only.
          </div>
        </form>
      </div>
    </div>
  );
}
