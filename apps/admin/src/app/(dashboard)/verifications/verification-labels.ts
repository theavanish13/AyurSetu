import type { ApplicationStatus, SellerRole } from "@/services/manufacturer-verification.service";

export const STATUS_STYLES: Record<ApplicationStatus, { label: string; className: string }> = {
  SUBMITTED: { label: "Submitted", className: "bg-blue-100 text-blue-800" },
  UNDER_REVIEW: { label: "Under review", className: "bg-amber-100 text-amber-800" },
  CORRECTIONS_REQUESTED: { label: "Corrections requested", className: "bg-orange-100 text-orange-800" },
  APPROVED: { label: "Approved", className: "bg-emerald-100 text-emerald-800" },
  REJECTED: { label: "Rejected", className: "bg-red-100 text-red-800" },
  WITHDRAWN: { label: "Withdrawn", className: "bg-slate-100 text-slate-600" },
};

export const ROLE_LABELS: Record<SellerRole, string> = {
  MANUFACTURER: "Manufacturer",
  BRAND_OWNER: "Brand owner",
  DISTRIBUTOR: "Distributor",
};

export const LICENCE_LABELS: Record<string, string> = {
  ASU_DRUG_MANUFACTURING: "ASU drug manufacturing",
  LOAN_LICENCE: "Loan licence",
  FSSAI: "FSSAI",
  COSMETIC_MANUFACTURING: "Cosmetic manufacturing",
  NOT_LICENSED: "Not licensed yet",
};
