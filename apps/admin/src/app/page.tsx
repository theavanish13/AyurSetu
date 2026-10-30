import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent, Badge } from "@ayursetu/ui";
import {
  Users,
  Building2,
  PackageCheck,
  FileText,
  Briefcase,
  ShoppingCart,
  CreditCard,
  Settings,
  ShieldCheck,
  Search,
  Bell,
  Clock,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const navItems = [
    { name: "Dashboard", icon: TrendingUp, href: "/", active: true },
    { name: "Users & Roles", icon: Users, href: "/users" },
    { name: "Organizations", icon: Building2, href: "/organizations" },
    {
      name: "Manufacturer Verification",
      icon: ShieldCheck,
      href: "/manufacturers",
      count: 4,
    },
    {
      name: "Product Moderation",
      icon: PackageCheck,
      href: "/products",
      count: 12,
    },
    { name: "Regulatory Cases", icon: FileText, href: "/regulatory", count: 7 },
    { name: "Consultancy Service", icon: Briefcase, href: "/consultancy" },
    { name: "Orders & Shipments", icon: ShoppingCart, href: "/orders" },
    { name: "Payments & Escrow", icon: CreditCard, href: "/payments" },
    { name: "Platform Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col">
        <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-200">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800 text-white font-bold text-sm">
            AS
          </div>
          <div>
            <div className="text-base font-bold text-slate-900 leading-none">
              AyurSetu
            </div>
            <div className="text-xs text-slate-500 mt-1">Admin Backoffice</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                item.active
                  ? "bg-emerald-50 text-emerald-900 font-semibold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon
                  className={`h-4 w-4 ${item.active ? "text-emerald-700" : "text-slate-400"}`}
                />
                <span>{item.name}</span>
              </div>
              {item.count && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 text-xs text-slate-500">
          AyurSetu v1.0.0-rc1
          <div className="text-slate-400">Environment: Development</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between">
          <div className="flex items-center gap-3 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search cases, license numbers, manufacturers..."
                className="w-full rounded-md border border-slate-200 pl-9 pr-4 py-1.5 text-sm outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              API Connected (Port 4000)
            </Badge>

            <button className="relative p-2 text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
              <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                AD
              </div>
              <div className="text-sm">
                <div className="font-medium text-slate-800 leading-none">
                  Super Administrator
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  admin@ayursetu.internal
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Compliance & Operations Overview
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Real-time monitoring of regulatory applications, marketplace
              moderation, and system activities.
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Active Regulatory Cases
                </CardTitle>
                <FileText className="h-4 w-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">24</div>
                <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> +5 new this week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Pending Manufacturer Verification
                </CardTitle>
                <Building2 className="h-4 w-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-700">4</div>
                <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Requires statutory document
                  review
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Product Moderation Queue
                </CardTitle>
                <PackageCheck className="h-4 w-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">12</div>
                <p className="text-xs text-slate-500 mt-1">
                  AYUSH labelling & claims check
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Escrow Protected Volume
                </CardTitle>
                <CreditCard className="h-4 w-4 text-slate-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-800">
                  ₹42,80,000
                </div>
                <p className="text-xs text-emerald-600 mt-1">
                  Across 18 wholesale orders
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Queue Placeholder */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-900">
                Priority Verification Queue
              </h2>
              <span className="text-xs text-slate-500">
                Auto-refresh every 60s
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  <div>
                    <div className="text-sm font-medium text-slate-800">
                      Vaidya Herbal Labs Pvt Ltd – Manufacturing Licence Renewal
                      (Form 25D)
                    </div>
                    <div className="text-xs text-slate-500">
                      Submitted 2 hours ago • State: Gujarat
                    </div>
                  </div>
                </div>
                <Badge variant="warning">Under Verification</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <div>
                    <div className="text-sm font-medium text-slate-800">
                      AyurGlow Organic Cosmetics – Proprietary Formulation Claim
                      Verification
                    </div>
                    <div className="text-xs text-slate-500">
                      Submitted yesterday • State: Maharashtra
                    </div>
                  </div>
                </div>
                <Badge variant="secondary">Assigned to Consultant</Badge>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
