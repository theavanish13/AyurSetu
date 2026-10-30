import Link from "next/link";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
} from "@ayursetu/ui";
import {
  FileCheck2,
  Store,
  ShieldCheck,
  Award,
  ScrollText,
  PackageSearch,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-800 text-white font-bold text-xl shadow-sm">
              AS
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-emerald-950">
                AyurSetu
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                AYUSH Ecosystem
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link
              href="#consultancy"
              className="hover:text-emerald-800 transition-colors"
            >
              Regulatory Services
            </Link>
            <Link
              href="#marketplace"
              className="hover:text-emerald-800 transition-colors"
            >
              B2B/B2C Marketplace
            </Link>
            <Link
              href="#compliance"
              className="hover:text-emerald-800 transition-colors"
            >
              GMP Compliance
            </Link>
            <Link
              href="http://localhost:3001"
              target="_blank"
              className="hover:text-emerald-800 transition-colors"
            >
              Admin Portal
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-emerald-50/70 via-stone-50 to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <Badge variant="secondary" className="mb-4 gap-1.5 py-1 px-3">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
              Bridging Ancient Wisdom & Modern AYUSH Regulation
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-950 sm:text-6xl max-w-4xl mx-auto leading-tight">
              Integrated AYUSH Regulatory Consultancy & Verified Marketplace
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto">
              Accelerate your Ayurvedic formulations from formulation to market.
              Comprehensive manufacturing licences, loan licences, GMP
              compliance, and verified B2B trading.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button size="lg" className="gap-2">
                Apply for Regulatory Service <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Explore Marketplace
              </Button>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section id="consultancy" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
                Three Integrated Pillars of AyurSetu
              </h2>
              <p className="mt-4 text-stone-600">
                A unified architecture connecting manufacturers, brands,
                regulatory experts, and distributors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pillar 1 */}
              <Card className="border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                    <FileCheck2 className="h-6 w-6" />
                  </div>
                  <CardTitle>Regulatory Consultancy</CardTitle>
                  <CardDescription>
                    End-to-end statutory assistance with state AYUSH licensing
                    authorities.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" /> Manufacturing
                    & Loan Licences
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" /> Classical vs
                    Proprietary Classification
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" /> Label &
                    Claims Review under D&C Act
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600" /> WHO-GMP &
                    COPP Documentation
                  </div>
                </CardContent>
              </Card>

              {/* Pillar 2 */}
              <Card className="border-amber-100 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                    <Store className="h-6 w-6" />
                  </div>
                  <CardTitle>B2B/B2C Marketplace</CardTitle>
                  <CardDescription>
                    Verified supply chain ecosystem with transparent pricing and
                    RFQ workflows.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <PackageSearch className="h-4 w-4 text-amber-600" />{" "}
                    Verified AYUSH Manufacturers
                  </div>
                  <div className="flex items-center gap-2">
                    <PackageSearch className="h-4 w-4 text-amber-600" />{" "}
                    Wholesale Pricing & MOQ Tiers
                  </div>
                  <div className="flex items-center gap-2">
                    <PackageSearch className="h-4 w-4 text-amber-600" /> RFQ &
                    Bulk Quotations
                  </div>
                  <div className="flex items-center gap-2">
                    <PackageSearch className="h-4 w-4 text-amber-600" /> Secure
                    Escrow & Payments
                  </div>
                </CardContent>
              </Card>

              {/* Pillar 3 */}
              <Card className="border-stone-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-stone-100 text-stone-800 flex items-center justify-center mb-4">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <CardTitle>Compliance & Governance</CardTitle>
                  <CardDescription>
                    Institutional oversight, document verification, and
                    tamper-proof audit trails.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <ScrollText className="h-4 w-4 text-stone-600" /> Regulatory
                    Case Tracking
                  </div>
                  <div className="flex items-center gap-2">
                    <ScrollText className="h-4 w-4 text-stone-600" /> Consultant
                    Assignment
                  </div>
                  <div className="flex items-center gap-2">
                    <ScrollText className="h-4 w-4 text-stone-600" /> Product
                    Moderation & Batch Verification
                  </div>
                  <div className="flex items-center gap-2">
                    <ScrollText className="h-4 w-4 text-stone-600" /> Real-time
                    System Audit Logging
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-100 py-8 text-center text-sm text-stone-500">
        <div className="mx-auto max-w-7xl px-4">
          <p>
            © {new Date().getFullYear()} AyurSetu Platform. All rights reserved.
          </p>
          <p className="mt-1 text-xs">
            Architected with npm Workspaces, Turborepo, Next.js App Router,
            NestJS, and PostgreSQL.
          </p>
        </div>
      </footer>
    </div>
  );
}
