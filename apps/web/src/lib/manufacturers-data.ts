// Static content and option lists for the For Manufacturers section.
// Enum values mirror prisma/schema.prisma (SellerRegistrationRole, SellerPlan, ManufacturerLicenceType,
// OnboardingDocumentType, BusinessConstitution) so they can be posted to /manufacturers/applications as-is.

export type SellerRole = "MANUFACTURER" | "BRAND_OWNER" | "DISTRIBUTOR";
export type SellerPlanId = "STARTER" | "GROWTH" | "ENTERPRISE";
export type LicenceType =
  | "ASU_DRUG_MANUFACTURING"
  | "LOAN_LICENCE"
  | "FSSAI"
  | "COSMETIC_MANUFACTURING"
  | "NOT_LICENSED";
export type OnboardingDocType =
  | "PAN_CARD"
  | "GST_CERTIFICATE"
  | "MANUFACTURING_LICENCE"
  | "LOAN_LICENCE"
  | "FACILITY_ADDRESS_PROOF"
  | "GMP_CERTIFICATE"
  | "OTHER";
export type Constitution = "PVT_LTD" | "LLP" | "PARTNERSHIP" | "PROPRIETORSHIP" | "PUBLIC_LTD" | "TRUST";
export type ApplicationStatus =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "CORRECTIONS_REQUESTED"
  | "APPROVED"
  | "REJECTED"
  | "WITHDRAWN";
export type DocumentStatus = "PENDING" | "VERIFIED" | "REJECTED";

export const SELLER_BENEFITS: Array<[icon: string, title: string, description: string]> = [
  ["doccheck", "Licensing support", "Consultants prepare and track your applications, with every query recorded."],
  ["lock", "Secure document vault", "Private, versioned storage. Distributors never see your licence files."],
  ["badge", "Verified seller badge", "Business verification builds trust with buyers and distributors."],
  ["truck", "Retail and B2B sales", "Sell to consumers and receive bulk enquiries from distributors."],
];

export const ONBOARDING_STEPS: Array<[icon: string, title: string, description: string]> = [
  ["user", "Create account", "Verify email and mobile"],
  ["store", "Business details", "PAN, GSTIN and address"],
  ["upload", "Upload documents", "Licences and certificates"],
  ["shield", "Admin review", "We may ask for corrections"],
  ["chart", "Dashboard live", "Apply, list and sell"],
];

export const VERIFICATION_LEVELS: Array<{ icon: string; title: string; description: string; chip: string }> = [
  { icon: "user", title: "Account", description: "Email and mobile confirmed by OTP.", chip: "blue" },
  { icon: "factory", title: "Business", description: "Legal entity, PAN, GSTIN and authorised representative.", chip: "" },
  { icon: "doc", title: "Documents", description: "Licences and certificates checked against their source.", chip: "gold" },
  { icon: "box", title: "Product", description: "Category, label, claims and licence reference reviewed per product.", chip: "amber" },
];

export interface SellerPlanInfo {
  id: SellerPlanId;
  title: string;
  price: string;
  perMonth: boolean;
  description: string;
  features: string[];
  popular?: boolean;
}

export const SELLER_PLANS: SellerPlanInfo[] = [
  {
    id: "STARTER",
    title: "Starter",
    price: "₹0",
    perMonth: false,
    description: "Up to 10 product listings, retail orders, standard support.",
    features: ["10 listings", "Retail storefront", "Order and payout reports"],
  },
  {
    id: "GROWTH",
    title: "Growth",
    price: "₹2,499",
    perMonth: true,
    description: "For growing brands that want distributor leads.",
    features: ["100 listings", "Distributor enquiries", "Featured placements", "Priority review"],
    popular: true,
  },
  {
    id: "ENTERPRISE",
    title: "Enterprise",
    price: "Custom",
    perMonth: false,
    description: "Multiple facilities, large catalogues and account management.",
    features: ["Unlimited listings", "Multi-facility profiles", "Dedicated manager", "API catalogue import"],
  },
];

export const SELLER_FAQS: Array<[question: string, answer: string]> = [
  [
    "I don’t have a manufacturing licence yet. Can I still register?",
    "Yes. Register your business and choose “Not licensed yet”. We will flag your account for licensing support, and you can list products once the applicable requirements are met.",
  ],
  [
    "Who can see my documents?",
    "Only you, your assigned consultant and AyurSetu reviewers. Files are stored privately and opened through time-limited links.",
  ],
  [
    "How long does verification take?",
    "Most applications are reviewed within 2–3 working days. If anything needs correcting we tell you exactly what, and you can respond from the application tracker.",
  ],
  [
    "How are payouts handled?",
    "Settlements follow the seller agreement, after deducting the applicable commission. You can download statements from your dashboard.",
  ],
  [
    "Why was my product held for review?",
    "Listings with unsupported or disease-treatment claims are held until the wording is corrected. Each product is reviewed on its own, even for verified sellers.",
  ],
];

export const REGISTRATION_ROLES: Array<{ id: SellerRole; icon: string; title: string; description: string }> = [
  { id: "MANUFACTURER", icon: "factory", title: "Manufacturer", description: "Own licensed facility" },
  { id: "BRAND_OWNER", icon: "tag", title: "Brand owner", description: "Manufacture via loan licence" },
  { id: "DISTRIBUTOR", icon: "truck", title: "Approved distributor", description: "Sell onboarded brands" },
];

export const CONSTITUTION_OPTIONS: Array<[Constitution, string]> = [
  ["PVT_LTD", "Private Limited"],
  ["LLP", "LLP"],
  ["PARTNERSHIP", "Partnership"],
  ["PROPRIETORSHIP", "Proprietorship"],
  ["PUBLIC_LTD", "Public Limited"],
  ["TRUST", "Trust / Society"],
];

export const LICENCE_TYPE_OPTIONS: Array<[LicenceType, string]> = [
  ["ASU_DRUG_MANUFACTURING", "ASU drug manufacturing licence"],
  ["LOAN_LICENCE", "Loan licence"],
  ["FSSAI", "FSSAI licence"],
  ["COSMETIC_MANUFACTURING", "Cosmetic manufacturing licence"],
  ["NOT_LICENSED", "Not licensed yet"],
];

export const CERTIFICATION_OPTIONS: Array<[string, string]> = [
  ["GMP", "GMP"],
  ["ISO_9001", "ISO 9001"],
  ["ORGANIC", "Organic"],
  ["NONE", "None yet"],
];

export const PRODUCT_CATEGORY_OPTIONS: Array<[string, string]> = [
  ["ayurvedic-medicines", "Ayurvedic medicines"],
  ["herbal-supplements", "Herbal supplements"],
  ["ayurvedic-oils", "Ayurvedic oils"],
  ["personal-care-cosmetics", "Personal care & cosmetics"],
  ["pain-relief-products", "Pain relief"],
  ["oral-care", "Oral care"],
  ["womens-wellness", "Women’s wellness"],
  ["health-wellness", "Health & wellness"],
];

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu", "Lakshadweep",
];

export const DOCUMENT_REQUIREMENTS: Array<{ type: OnboardingDocType; label: string; requirement: string; required: boolean }> = [
  { type: "PAN_CARD", label: "PAN card", requirement: "Required", required: true },
  { type: "FACILITY_ADDRESS_PROOF", label: "Facility address proof", requirement: "Required", required: true },
  { type: "GST_CERTIFICATE", label: "GST certificate", requirement: "If applicable", required: false },
  { type: "MANUFACTURING_LICENCE", label: "Manufacturing licence", requirement: "Required for listing", required: false },
  { type: "LOAN_LICENCE", label: "Loan licence", requirement: "Brand owners", required: false },
  { type: "GMP_CERTIFICATE", label: "GMP certificate", requirement: "Optional", required: false },
  { type: "OTHER", label: "Other document", requirement: "Optional", required: false },
];

export const DOCUMENT_LABELS: Record<OnboardingDocType, string> = Object.fromEntries(
  DOCUMENT_REQUIREMENTS.map((d) => [d.type, d.label]),
) as Record<OnboardingDocType, string>;

export const STATUS_CHIP: Record<ApplicationStatus, { label: string; chip: string }> = {
  SUBMITTED: { label: "Submitted", chip: "blue" },
  UNDER_REVIEW: { label: "Under review", chip: "amber" },
  CORRECTIONS_REQUESTED: { label: "Corrections requested", chip: "red" },
  APPROVED: { label: "Approved", chip: "" },
  REJECTED: { label: "Rejected", chip: "red" },
  WITHDRAWN: { label: "Withdrawn", chip: "grey" },
};

export const DOCUMENT_STATUS_CHIP: Record<DocumentStatus, { label: string; chip: string }> = {
  PENDING: { label: "Pending check", chip: "amber" },
  VERIFIED: { label: "Verified", chip: "" },
  REJECTED: { label: "Rejected", chip: "red" },
};

/** Manufacturer-focused licensing paths, each pointing at an existing /services/[slug] page. */
export const MANUFACTURER_LICENSING_PATHS: Array<{
  icon: string;
  title: string;
  whoFor: string;
  serviceSlug: string;
}> = [
  {
    icon: "factory",
    title: "I run my own facility",
    whoFor: "You own or lease premises and want to manufacture ASU drugs under Form 25D.",
    serviceSlug: "manufacturing-licence",
  },
  {
    icon: "tag",
    title: "I own a brand, someone else makes it",
    whoFor: "You sell under your name but production happens at a licensed third-party facility.",
    serviceSlug: "loan-licence",
  },
  {
    icon: "scale",
    title: "I’m not sure what my product is",
    whoFor: "Drug, supplement or cosmetic? Get a written classification before you spend on packaging.",
    serviceSlug: "product-classification",
  },
  {
    icon: "shield",
    title: "Inspection is coming up",
    whoFor: "Readiness review against Schedule T with SOP templates and a gap-closure plan.",
    serviceSlug: "gmp-compliance",
  },
  {
    icon: "doccheck",
    title: "My label is ready to print",
    whoFor: "Check mandatory declarations and claims before you commit to a print run.",
    serviceSlug: "label-claims-review",
  },
  {
    icon: "globe",
    title: "I want to export",
    whoFor: "Documents and target-market requirements for shipping Ayurvedic products overseas.",
    serviceSlug: "export-documentation",
  },
];
