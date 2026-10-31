"use client";

import React, { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, AlertTriangle, RefreshCw } from "lucide-react";
import { adminLogin } from "@/lib/admin-auth";

interface AdminLoginPageProps {
  searchParams?: Promise<{ next?: string }>;
}

export default function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = searchParams ? use(searchParams) : undefined;
  const next = params?.next?.startsWith("/") && !params.next.startsWith("//") ? params.next : "/";
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await adminLogin(email.trim(), password, rememberMe);
      router.replace(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="bg-emerald-900 text-white p-6 sm:p-8 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white font-bold text-xl mb-3 shadow-inner">
            AS
          </div>
          <h1 className="text-xl font-bold">AyurSetu Operations Console</h1>
          <p className="text-xs text-emerald-200/80 mt-1">
            Regulatory administration and verified marketplace management.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-start gap-2" role="alert">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-px" />
              {error}
            </div>
          )}

          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-700 mb-1">
              Work email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@ayursetu.in"
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded" />
            Keep me signed in on this device
          </label>

          <button
            type="submit"
            disabled={busy}
            className="w-full mt-2 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            {busy ? <RefreshCw className="h-4 w-4 animate-spin" /> : null}
            Access Operations Console {!busy && <ArrowRight className="h-4 w-4" />}
          </button>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
            Platform staff only. Your role is set on your account and checked on every request.
          </div>
        </form>
      </div>
    </div>
  );
}
