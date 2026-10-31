import { Metadata } from "next";
import { ModerationClient } from "./moderation-client";

export const metadata: Metadata = {
  title: "Product Catalog Moderation & Rule 161 Compliance | AyurSetu Admin",
  description:
    "Statutory gatekeeper: Rule 161 label caution checks, Schedule E(1) poisonous herb audits, and Vaidya clinical approvals.",
};

export default function ModerationPage() {
  return <ModerationClient />;
}
