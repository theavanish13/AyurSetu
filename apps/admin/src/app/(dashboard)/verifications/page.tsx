import { Metadata } from "next";
import { VerificationsClient } from "./verifications-client";

export const metadata: Metadata = {
  title: "Manufacturer & Seller Verifications | AyurSetu Admin",
  description: "Seller onboarding queue: business KYC, licence checks and document verification.",
};

export default function VerificationsPage() {
  return <VerificationsClient />;
}
