import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";
import { RegistrationWizard } from "@/components/manufacturers/registration-wizard";
import type { SellerPlanId, SellerRole } from "@/lib/manufacturers-data";

export const metadata: Metadata = {
  title: "Start Seller Registration | AyurSetu",
  description: "Register as a manufacturer, brand owner or approved distributor on AyurSetu.",
};

const PLAN_PARAM: Record<string, SellerPlanId> = { starter: "STARTER", growth: "GROWTH", enterprise: "ENTERPRISE" };
const ROLE_PARAM: Record<string, SellerRole> = {
  manufacturer: "MANUFACTURER",
  "brand-owner": "BRAND_OWNER",
  distributor: "DISTRIBUTOR",
};

interface RegisterPageProps {
  searchParams: Promise<{ plan?: string; role?: string }>;
}

export default async function StartRegistrationPage({ searchParams }: RegisterPageProps) {
  const { plan, role } = await searchParams;

  return (
    <div className="manufacturer-register-page">
      <ManufacturerHero
        crumbs={[["For Manufacturers", "/manufacturers"], ["Start Registration"]]}
        eyebrow="Seller onboarding"
        title="Start your registration"
        lead="Takes about 15 minutes. Keep your PAN, GSTIN and licence copies ready. Verification usually takes 2–3 working days."
      />

      <section className="band" id="wizard">
        <div className="wrap">
          <div className="card" style={{ padding: "32px" }}>
            <RegistrationWizard
              initialPlan={plan ? PLAN_PARAM[plan.toLowerCase()] : undefined}
              initialRole={role ? ROLE_PARAM[role.toLowerCase()] : undefined}
            />
          </div>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "20px", justifyContent: "space-between" }}>
            <span className="muted" style={{ fontSize: "13.5px", display: "flex", gap: "8px", alignItems: "center" }}>
              <Icon name="lock" /> Your documents are visible only to you, your consultant and AyurSetu reviewers.
            </span>
            <Link className="link" href="/manufacturers/track">
              Already applied? Track your application <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
