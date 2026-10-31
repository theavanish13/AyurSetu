"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  CheckSquare,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { useAdminStore } from "@/stores/admin-store";

export default function AdminDashboardPage() {
  const { activeRole, activeOrgId } = useAdminStore();

  const STATS = [
    {
      title: "Active Regulatory Cases",
      value: "7",
      subtext: "2 awaiting queries from SLA",
      icon: FileText,
      trend: "+2 this week",
      link: "/cases",
      badgeColor: "bg-blue-100 text-blue-800",
    },
    {
      title: "Pending Catalog Moderations",
      value: "12",
      subtext: "3 flagged for Schedule E1 check",
      icon: CheckSquare,
      trend: "5 require Vaidya approval",
      link: "/moderation",
      badgeColor: "bg-red-100 text-red-800",
    },
    {
      title: "KYC & Facility Verifications",
      value: "4",
      subtext: "2 GMP Schedule T audits",
      icon: ShieldCheck,
      trend: "1 pending site walkthrough",
      link: "/verifications",
      badgeColor: "bg-amber-100 text-amber-800",
    },
    {
      title: "Marketplace Operations",
      value: "₹4,82,500",
      subtext: "38 orders across 4 clusters",
      icon: TrendingUp,
      trend: "+14.2% vs last month",
      link: "/orders",
      badgeColor: "bg-emerald-100 text-emerald-800",
    },
  ];

  const ACTIVE_CASES = [
    {
      id: "AS-CAS-2026-001",
      org: "Sahyadri Herbals & Extracts",
      service: "Manufacturing Licence (Form 24-D)",
      officer: "Dr. Arvind Varma",
      status: "In Progress",
      statusVariant: "blue",
      date: "28 Oct 2026",
    },
    {
      id: "AS-CAS-2026-002",
      org: "Vanaushadhi Labs Pvt Ltd",
      service: "Label & Claims Review (Rule 161)",
      officer: "Dr. K. Nambiar",
      status: "Query Received",
      statusVariant: "amber",
      date: "26 Oct 2026",
    },
    {
      id: "AS-CAS-2026-003",
      org: "Kerala Ayurveda Limited",
      service: "Export Documentation (COPP)",
      officer: "Meera Nair",
      status: "Submitted to SLA",
      statusVariant: "emerald",
      date: "24 Oct 2026",
    },
    {
      id: "AS-CAS-2026-004",
      org: "Ganga Botanicals",
      service: "Product Classification Checker",
      officer: "Dr. S. Patil",
      status: "Assessment Completed",
      statusVariant: "emerald",
      date: "22 Oct 2026",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner / Context Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Operations &amp; Compliance Center
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              <Sparkles className="h-3 w-3" />
              Role: {activeRole}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Enterprise administration console for AYUSH regulatory dossiers, verified marketplace moderation, and statutory audits.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-sm font-semibold transition-colors shadow-xs"
          >
            Manage Cases <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STATS.map((stat) => (
          <Link
            key={stat.title}
            href={stat.link}
            className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                {stat.title}
              </span>
              <div className="h-9 w-9 rounded-lg bg-slate-50 group-hover:bg-emerald-50 text-slate-600 group-hover:text-emerald-700 flex items-center justify-center transition-colors">
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-slate-900 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {stat.subtext}
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-emerald-700">
              <span>{stat.trend}</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Operational Case Management Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Active AYUSH Regulatory Applications
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live case pipeline across State Licensing Authorities (SLA).
            </p>
          </div>
          <Link
            href="/cases"
            className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
          >
            View all 7 cases <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Case ID</th>
                <th className="px-5 py-3">Applicant Organization</th>
                <th className="px-5 py-3">Service Dossier</th>
                <th className="px-5 py-3">Assigned Officer</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Last Updated</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACTIVE_CASES.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-emerald-950 font-mono">
                    {c.id}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-800">
                    {c.org}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {c.service}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {c.officer}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        c.statusVariant === "emerald"
                          ? "bg-emerald-100 text-emerald-800"
                          : c.statusVariant === "amber"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {c.date}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      href={`/cases`}
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                    >
                      Review Dossier →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statutory Alerts & Quick Compliance Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Schedule E1 Warning Log */}
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <AlertOctagon className="h-4 w-4 text-red-600" />
              Schedule E1 Poison &amp; Rule 161 Compliance Queue
            </div>
            <span className="text-xs text-red-700 bg-red-50 font-semibold px-2 py-0.5 rounded-full">
              3 Requires Action
            </span>
          </div>

          <div className="mt-3 divide-y divide-slate-100 text-xs">
            <div className="py-2.5">
              <div className="font-semibold text-slate-900">
                Batch #VANA-B3 · Vatsanabha (Aconitum chasmanthum)
              </div>
              <div className="text-slate-500 mt-0.5">
                Formulation classified as Poisonous ASU Drug under Schedule E(1). Mandatory red warning border &quot;Caution: To be taken under medical supervision only&quot; missing on secondary packaging.
              </div>
            </div>
            <div className="py-2.5">
              <div className="font-semibold text-slate-900">
                Batch #NIR-B12 · Bhang (Cannabis sativa extract)
              </div>
              <div className="text-slate-500 mt-0.5">
                Schedule E(1) item verification pending State Excise and AYUSH license cross-verification.
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Tenant Scope Info */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Clock className="h-4 w-4 text-emerald-700" />
                Active Multi-Tenant Operations Scope
              </div>
              <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                Tenant: {activeOrgId}
              </span>
            </div>
            <div className="mt-3 text-xs text-slate-600 space-y-2">
              <p>
                All data queries and database mutations in this administrative console are scoped by the current tenant organization header (<code className="bg-slate-100 px-1 py-0.5 rounded text-emerald-800 font-mono">X-Organization-Id</code>).
              </p>
              <p>
                When scoped to <b className="text-slate-900">&quot;All Organizations&quot;</b>, platform-level governance and SLA filing queues are visible across all participating manufacturers and distributors.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Forensic Audit Chaining: SHA-256 Enabled</span>
            <Link href="/audit" className="font-semibold text-emerald-700 hover:underline">
              Inspect Audit Vault →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

