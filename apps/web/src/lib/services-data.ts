export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDocument {
  name: string;
  required: boolean;
}

export interface WebRegulatoryService {
  id: string;
  slug: string;
  aliases: string[];
  title: string;
  shortDescription: string;
  price: number;
  time: string;
  icon: string;
  statutoryRule: string;
  overview: string;
  inclusions: string[];
  documents: ServiceDocument[];
  faqs: ServiceFaq[];
}

export const REGULATORY_SERVICES: WebRegulatoryService[] = [
  {
    id: "AYU-SRV-MFG",
    slug: "manufacturing-licence",
    aliases: ["mfg", "service-mfg", "manufacturing-licence-assistance"],
    title: "Manufacturing Licence Assistance",
    shortDescription: "Application preparation and submission support for ASU drug manufacturing licences.",
    price: 24999,
    time: "4–8 weeks",
    icon: "factory",
    statutoryRule: "Drugs & Cosmetics Rules 1945, Rule 158B & Schedule T",
    overview:
      "We assess your premises, staff, product list and existing records, prepare a complete application set, and coordinate submission through the applicable official process. Every acknowledgement, reference number and authority query is recorded on your case dashboard.",
    inclusions: [
      "Product classification review",
      "Category-specific document checklist",
      "Premises and staffing requirement guidance",
      "Application drafting and review",
      "Submission support via official channels",
      "Query response assistance",
      "Case dashboard with next actions",
      "Dedicated regulatory consultant",
    ],
    documents: [
      { name: "Business registration, PAN and GSTIN (where applicable)", required: true },
      { name: "Facility address, layout and ownership or rent proof", required: true },
      { name: "Technical staff qualification records (BAMS/B.Pharm Ayu)", required: true },
      { name: "Product list with formulation classical references", required: false },
      { name: "Equipment, machinery and quality control lab details", required: false },
    ],
    faqs: [
      {
        q: "How long does the licensing process take?",
        a: "Our dossier preparation typically takes 4–8 weeks. State Licensing Authority (SLA) inspection and processing time is separate and subject to government scheduling.",
      },
      {
        q: "Do you guarantee license approval?",
        a: "No. AyurSetu prepares and submits an airtight, verified statutory dossier, but statutory decisions are exercised exclusively by the State Licensing Authority.",
      },
      {
        q: "Are government fees included?",
        a: "No. Official statutory treasury fees are paid separately per the state AYUSH schedule. Our quotation itemizes all estimated government fees upfront.",
      },
      {
        q: "Can I list products on the marketplace once licensed?",
        a: "Yes. Once your Form 25D license is issued and GMP verified, your products move directly to marketplace onboarding with verified vendor status.",
      },
    ],
  },
  {
    id: "AYU-SRV-LOAN",
    slug: "loan-licence",
    aliases: ["loan", "service-loan", "loan-licence-support"],
    title: "Loan Licence Support",
    shortDescription: "For brand owners who manufacture through a licensed third-party facility.",
    price: 14999,
    time: "3–5 weeks",
    icon: "doccheck",
    statutoryRule: "Drugs & Cosmetics Rules 1945, Rule 153A",
    overview:
      "If you sell under your own brand but manufacture at another licensed facility, we prepare the loan licence documentation, coordinate with the host manufacturer and track the case to completion.",
    inclusions: [
      "Host facility document coordination",
      "Agreement checklist & vetting",
      "Form 25E statutory drafting",
      "Submission support to State Licensing Authority",
      "Query response assistance",
      "Online case milestone tracking",
    ],
    documents: [
      { name: "Brand owner business documents (PAN, GSTIN, Incorporation)", required: true },
      { name: "Host manufacturer Form 25D licence copy & valid renewal", required: true },
      { name: "Statutory third-party manufacturing agreement", required: true },
      { name: "Proposed product list and pharmacopoeial formulation references", required: false },
    ],
    faqs: [
      {
        q: "What is the difference between a loan licence and third-party contract manufacturing?",
        a: "A loan licence (Form 25E) grants your brand its own statutory license number issued by the state authority using the manufacturing premises of another licensed firm.",
      },
      {
        q: "Can the host manufacturer be in a different state?",
        a: "Yes, provided the host facility has sufficient spare capacity certified under Schedule T GMP rules.",
      },
      {
        q: "Do I need my own technical staff for a loan licence?",
        a: "In most states, the qualified technical personnel of the host manufacturing unit oversee production under the agreement.",
      },
    ],
  },
  {
    id: "AYU-SRV-PROD-APP",
    slug: "product-classification",
    aliases: ["class", "service-class", "classification"],
    title: "Product Classification",
    shortDescription: "Find out whether your product is an Ayurvedic drug, health supplement or cosmetic.",
    price: 2999,
    time: "3 working days",
    icon: "scale",
    statutoryRule: "Drugs & Cosmetics Act 1940 & FSSAI Act 2006 Harmonization",
    overview:
      "Classification depends on formulation, intended use and claims, not the product name. We review your product and give a written opinion on the applicable pathway before you spend on licensing or packaging.",
    inclusions: [
      "Formulation and ingredient review against pharmacopoeia",
      "Intended use and therapeutic claims audit",
      "Written legal classification advisory opinion",
      "Recommended regulatory licensing roadmap",
    ],
    documents: [
      { name: "Complete botanical ingredient list with percentage/ratios", required: true },
      { name: "Draft packaging artwork or digital mockups", required: true },
      { name: "Intended therapeutic use and proposed label claims", required: true },
    ],
    faqs: [
      {
        q: "Why does classification matter before printing labels?",
        a: "Printing before legal classification risks seizure or stop-sale notices under DMR Act 1954 or Rule 161 if therapeutic claims exceed your regulatory license type.",
      },
      {
        q: "Can the same herb be classified as both a drug and a food supplement?",
        a: "Yes. For example, Ashwagandha in classical extract with therapeutic claims is an Ayurvedic medicine, but in recommended daily allowance (RDA) limits for general nutrition it can fall under FSSAI.",
      },
      {
        q: "How fast is the written opinion issued?",
        a: "Within 3 working days of receiving your ingredient list and proposed label artwork.",
      },
    ],
  },
  {
    id: "AYU-SRV-LABEL",
    slug: "label-claims-review",
    aliases: ["label", "service-label", "label-claims"],
    title: "Label & Claims Review",
    shortDescription: "Review of artwork, mandatory declarations and claims before you print.",
    price: 4999,
    time: "5 working days",
    icon: "tag",
    statutoryRule: "Drugs & Cosmetics Rules 1945, Rule 161 & DMR (OA) Act 1954",
    overview:
      "We check your label against the requirements of its product category and flag unsupported or misleading claims. Each artwork revision is kept on file so you can see what changed and why.",
    inclusions: [
      "Mandatory statutory declaration check (Rule 161 compliance)",
      "Claims & medical wording scrutiny against DMR Act 1954",
      "Marked-up artwork PDF with specific line-item redlines",
      "One full revision round included at no extra cost",
      "Audit trail version history on your dashboard",
    ],
    documents: [
      { name: "Complete label artwork (Vector PDF or high-res graphic)", required: true },
      { name: "Botanical ingredient list with Latin binomials", required: true },
      { name: "Existing manufacturing license or FSSAI registration details", required: false },
    ],
    faqs: [
      {
        q: "What is Rule 161?",
        a: "Rule 161 mandates bilingual ingredient listings, net contents, manufacturing license number, batch details, and conspicuous red vertical caution borders for Schedule E(1) poisonous botanical ingredients.",
      },
      {
        q: "What claims are prohibited under DMR Act 1954?",
        a: "Claims relating to curing chronic lifestyle ailments listed in the Schedule (such as diabetes cure, cancer treatment, or blindness) are strictly prohibited.",
      },
      {
        q: "Do you provide marked-up design files?",
        a: "Yes, our regulatory team marks up your vector artwork directly with exact statutory wording substitutions.",
      },
    ],
  },
  {
    id: "AYU-SRV-GMP",
    slug: "gmp-compliance",
    aliases: ["gmp", "service-gmp", "gmp-guidance"],
    title: "GMP & Compliance Guidance",
    shortDescription: "Facility readiness checks, SOPs and documentation for good manufacturing practice.",
    price: 19999,
    time: "2–4 weeks",
    icon: "shield",
    statutoryRule: "Drugs & Cosmetics Rules 1945, Schedule T GMP Standards",
    overview:
      "A structured readiness review of your facility and records, followed by SOP templates and a gap-closure plan your team can act on before inspection.",
    inclusions: [
      "Facility layout & HVAC hygiene zoning checklist",
      "Comprehensive gap assessment audit report",
      "Standard Operating Procedure (SOP) and batch manufacturing record (BMR) templates",
      "Technical training session for plant personnel",
      "Follow-up mock audit review call",
    ],
    documents: [
      { name: "Manufacturing facility layout blueprint", required: true },
      { name: "Existing SOPs, cleaning logs and batch records", required: true },
      { name: "Machinery, equipment and instrument list", required: true },
      { name: "Quality control testing laboratory setup details", required: false },
    ],
    faqs: [
      {
        q: "Is Schedule T mandatory for all Ayurvedic manufacturers?",
        a: "Yes. Every manufacturing unit producing Ayurvedic drugs must comply with the sanitary conditions, machinery requirements, and testing facilities prescribed in Schedule T.",
      },
      {
        q: "Can testing be outsourced to an approved lab?",
        a: "Yes. Raw material and finished product testing can be performed in an approved government or NABL-accredited testing laboratory.",
      },
      {
        q: "Do you help during the government drug inspector visit?",
        a: "We train your technical team and prepare all BMRs and documentation so you are fully prepared for the inspector walkthrough.",
      },
    ],
  },
  {
    id: "AYU-SRV-EXP-FSC",
    slug: "export-documentation",
    aliases: ["export", "service-export", "export-support"],
    title: "Export Documentation",
    shortDescription: "Documentation and guidance for taking Ayurvedic products to overseas markets.",
    price: 12999,
    time: "2–4 weeks",
    icon: "globe",
    statutoryRule: "Ministry of AYUSH Export Guidelines, WHO-GMP CoPP, Free Sale Certificate",
    overview:
      "We help you assemble the documents commonly requested for export, and map the requirements of your target market so you know what is needed before shipping.",
    inclusions: [
      "Target market import regulation and permissible botanical checklist",
      "Free Sale Certificate (FSC) & CoPP application drafting",
      "Certificate of Analysis (COA) heavy metal & pesticide residue audit",
      "Bilingual label and supplement facts adaptation guidance",
    ],
    documents: [
      { name: "Valid Form 25D manufacturing licence copy", required: true },
      { name: "Product list with quantitative composition", required: true },
      { name: "Target destination country and overseas buyer requirements", required: true },
    ],
    faqs: [
      {
        q: "What is a Free Sale Certificate (FSC)?",
        a: "An official certificate issued by the State Licensing Authority certifying that the product is freely sold in India and manufactured under GMP conditions.",
      },
      {
        q: "What testing is required for export to EU/US?",
        a: "Stringent limits on heavy metals (lead, cadmium, mercury, arsenic), microbial pathogen clearance, aflatoxins, and multi-residue pesticide screening in NABL laboratories.",
      },
      {
        q: "Do different countries have banned herbs?",
        a: "Yes. Several countries restrict herbs containing certain alkaloids (such as Ephedra/Somlata or Aristolochia). We pre-screen your formulation.",
      },
    ],
  },
];

export function getServiceBySlug(slugOrId: string): WebRegulatoryService | undefined {
  const clean = slugOrId.trim().toLowerCase();
  return REGULATORY_SERVICES.find(
    (s) =>
      s.slug.toLowerCase() === clean ||
      s.id.toLowerCase() === clean ||
      s.aliases.some((a) => a.toLowerCase() === clean),
  );
}

// Classification Questions Data (CQ)
export interface ClassificationOption {
  value: string;
  label: string;
}

export interface ClassificationQuestion {
  key: string;
  title: string;
  options: ClassificationOption[];
}

export const CLASSIFICATION_QUESTIONS: ClassificationQuestion[] = [
  {
    key: "purpose",
    title: "What is the product mainly meant for?",
    options: [
      { value: "treat", label: "Treating or managing a health condition" },
      { value: "well", label: "General wellbeing, immunity, or daily nutrition" },
      { value: "care", label: "Cleansing, beautifying, or personal care" },
      { value: "unsure", label: "Not sure yet" },
    ],
  },
  {
    key: "basis",
    title: "How is the formulation described?",
    options: [
      { value: "classical", label: "Based on an authoritative classical Ayurvedic text" },
      { value: "proprietary", label: "A proprietary Ayurvedic formulation (aqueous extract)" },
      { value: "food", label: "A food, dietary supplement, or botanical tea" },
      { value: "cosmetic", label: "A cosmetic, ubtan, or hair oil" },
    ],
  },
  {
    key: "use",
    title: "How is it consumed or administered?",
    options: [
      { value: "oral", label: "Swallowed internally (tablet, churna, kwatha, liquid)" },
      { value: "topical", label: "Applied externally on skin, scalp, or hair" },
      { value: "mouth", label: "Used in the oral cavity (mouthwash/gargle, not swallowed)" },
      { value: "other", label: "Other mode of administration" },
    ],
  },
  {
    key: "claims",
    title: "Will the label or advertising mention any disease or medical condition?",
    options: [
      { value: "yes", label: "Yes (mentions symptoms, disorders, or clinical benefits)" },
      { value: "no", label: "No (general wellness, beauty, or nutritional claims only)" },
      { value: "unsure", label: "Not sure / In development" },
    ],
  },
];

export interface ClassificationResult {
  title: string;
  icon: string;
  summary: string;
  framework: string;
  recommendedServiceSlug: string;
  serviceTitle: string;
  fee: number;
}

export function evaluateClassification(answers: Record<string, string>): ClassificationResult {
  const { purpose, basis, use, claims } = answers;

  if (purpose === "unsure" && claims === "unsure") {
    return {
      title: "Other or Unclear Pathway",
      icon: "info",
      summary:
        "Your answers point in more than one direction. A specialist should review the formulation, label and intended use before you commit to packaging artwork or licensing fees.",
      framework: "Individual Regulatory & Pharmacopoeial Review",
      recommendedServiceSlug: "product-classification",
      serviceTitle: "Product Classification Advisory",
      fee: 2999,
    };
  }

  if (purpose === "treat" || basis === "classical" || basis === "proprietary" || claims === "yes") {
    return {
      title: "Likely an Ayurvedic Drug",
      icon: "flask",
      summary:
        "Products intended to treat or manage medical conditions, or prepared strictly from classical Ayurvedic pharmacopoeias, follow the ASU drug licensing pathway under Drugs and Cosmetics Rules 1945 (Form 25D or Form 25E).",
      framework: "Drugs and Cosmetics Act 1940 & Rules 1945, Rule 158B & Schedule T",
      recommendedServiceSlug: "manufacturing-licence",
      serviceTitle: "Manufacturing Licence Assistance",
      fee: 24999,
    };
  }

  if (basis === "food" || (purpose === "well" && use === "oral")) {
    return {
      title: "Likely a Health Supplement",
      icon: "leaf",
      summary:
        "Products taken for general wellbeing and described as food or botanical dietary supplements are assessed under the FSSAI framework. Disease-treatment claims are strictly prohibited.",
      framework: "FSSAI (Health Supplements, Nutraceuticals, Special Dietary Use) Regulations 2016",
      recommendedServiceSlug: "product-classification",
      serviceTitle: "Product Classification Advisory",
      fee: 2999,
    };
  }

  if (purpose === "care" || basis === "cosmetic" || use === "topical" || use === "mouth") {
    return {
      title: "Likely an AYUSH Cosmetic",
      icon: "heart",
      summary:
        "Products used to cleanse, beautify, or promote attractiveness without disease-treatment claims usually follow the cosmetics regulatory pathway (Form 32).",
      framework: "Cosmetics Rules 2020 / AYUSH Cosmetic Licensing",
      recommendedServiceSlug: "label-claims-review",
      serviceTitle: "Label & Claims Compliance Review",
      fee: 4999,
    };
  }

  return {
    title: "Other or Unclear Pathway",
    icon: "info",
    summary:
      "Your answers point in more than one direction. A specialist should review the formulation, label and intended use before you go further.",
    framework: "Vaidya Clinical & Legal Scrutiny",
    recommendedServiceSlug: "product-classification",
    serviceTitle: "Product Classification Advisory",
    fee: 2999,
  };
}

// Sample Tracking Cases
export interface TrackingCaseDetail {
  id: string;
  applicationNumber: string;
  org: string;
  serviceTitle: string;
  serviceSlug: string;
  slaAuthority: string;
  officer: string;
  nextAction: string;
  responsible: string;
  dueDate: string;
  status: string;
  statusChipClass: string;
  timeline: Array<{ step: string; description: string; date?: string; done: boolean; isCurrent?: boolean }>;
  documents: Array<{ name: string; version: string; status: string; statusClass: string }>;
  latestMessage: { sender: string; date: string; content: string };
}

export const SAMPLE_TRACKING_CASES: Record<string, TrackingCaseDetail> = {
  "AS-REG-2026-0312": {
    id: "AS-REG-2026-0312",
    applicationNumber: "AYU-APP-2026-0312",
    org: "Vanaushadhi Labs Pvt Ltd",
    serviceTitle: "Manufacturing Licence Assistance (Form 25-D)",
    serviceSlug: "manufacturing-licence",
    slaAuthority: "Maharashtra SLA (FDA AYUSH Wing, Bandra Kurla Complex)",
    officer: "Dr. Arvind Varma (Senior Regulatory Consultant)",
    nextAction: "Submit revised bilingual label artwork with Rule 161 caution text",
    responsible: "Applicant / Client",
    dueDate: "05 Nov 2026",
    status: "Query Received",
    statusChipClass: "bg-red-50 text-red-800 border-red-200",
    timeline: [
      { step: "New enquiry", description: "Initial request received", date: "12 Sep", done: true },
      { step: "Classification review", description: "Pathway under review", date: "13 Sep", done: true },
      { step: "Documents pending", description: "Waiting on client files", date: "18 Sep", done: true },
      { step: "Assessment completed", description: "Scope and BMR identified", date: "22 Sep", done: true },
      { step: "Quotation sent", description: "Fees and deliverables shared", date: "23 Sep", done: true },
      { step: "Payment pending", description: "Retainer fee received", date: "24 Sep", done: true },
      { step: "In progress", description: "Consultant prepared Form 25D set", date: "25 Sep", done: true },
      { step: "Submitted to SLA", description: "Official physical submission logged", date: "06 Oct", done: true },
      {
        step: "Query received",
        description: "Authority requested revised bilingual caution artwork",
        date: "14 Oct",
        done: false,
        isCurrent: true,
      },
      { step: "Completed", description: "State license issued", done: false },
    ],
    documents: [
      { name: "Label artwork", version: "v3", status: "Changes requested", statusClass: "text-red-700 bg-red-50 border-red-200" },
      { name: "Formulation sheet", version: "v1", status: "Accepted by SLA", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { name: "Facility layout blueprint", version: "v2", status: "Accepted by SLA", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { name: "Staff qualification records", version: "v1", status: "Accepted by SLA", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
    ],
    latestMessage: {
      sender: "Dr. Arvind Varma",
      date: "14 Oct 2026",
      content:
        "The State Licensing Authority has requested that the cautionary claim on the primary panel carry Rule 161 red line demarcations. I have annotated v3 of your artwork. Please review and re-upload v4 by 05 Nov 2026.",
    },
  },
  "AS-CAS-2026-001": {
    id: "AS-CAS-2026-001",
    applicationNumber: "AYU-APP-2026-0081",
    org: "Sahyadri Herbals & Extracts",
    serviceTitle: "Manufacturing Licence Assistance (Form 24-D)",
    serviceSlug: "manufacturing-licence",
    slaAuthority: "Maharashtra SLA (FDA AYUSH Wing, Mumbai)",
    officer: "Dr. Arvind Varma",
    nextAction: "Dossier review and mock plant inspection",
    responsible: "Lead Consultant",
    dueDate: "15 Nov 2026",
    status: "In Progress",
    statusChipClass: "bg-amber-50 text-amber-800 border-amber-200",
    timeline: [
      { step: "New enquiry", description: "Initial request received", date: "01 Oct", done: true },
      { step: "Classification review", description: "Confirmed as classical Ayurvedic tablet", date: "03 Oct", done: true },
      { step: "Documents pending", description: "All facility blueprints received", date: "08 Oct", done: true },
      { step: "Assessment completed", description: "Schedule T compliance gaps flagged", date: "12 Oct", done: true },
      { step: "In progress", description: "Compiling Form 24-D statutory application", date: "20 Oct", done: false, isCurrent: true },
      { step: "Submitted", description: "Submission to State Licensing Authority", done: false },
      { step: "Completed", description: "License grant", done: false },
    ],
    documents: [
      { name: "Factory blueprint", version: "v1", status: "Verified", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { name: "QC lab equipment certificate", version: "v1", status: "Under Review", statusClass: "text-amber-700 bg-amber-50 border-amber-200" },
    ],
    latestMessage: {
      sender: "Dr. Arvind Varma",
      date: "25 Oct 2026",
      content: "Form 24-D application draft is ready. We will review the HVAC zoning before submission next week.",
    },
  },
  "AS-CAS-2026-003": {
    id: "AS-CAS-2026-003",
    applicationNumber: "AYU-APP-2026-0094",
    org: "Kerala Ayurveda Limited",
    serviceTitle: "Export Documentation Support (COPP / WHO-GMP)",
    serviceSlug: "export-documentation",
    slaAuthority: "Kerala SLA (Trivandrum)",
    officer: "Meera Nair",
    nextAction: "Awaiting physical endorsement from SLA office",
    responsible: "State Licensing Authority",
    dueDate: "10 Nov 2026",
    status: "Submitted to SLA",
    statusChipClass: "bg-blue-50 text-blue-800 border-blue-200",
    timeline: [
      { step: "New enquiry", description: "COPP export dossier requested", date: "15 Sep", done: true },
      { step: "Dossier Preparation", description: "WHO-GMP documents assembled", date: "28 Sep", done: true },
      { step: "Submitted to SLA", description: "Filed at Trivandrum SLA headquarters", date: "10 Oct", done: false, isCurrent: true },
      { step: "Completed", description: "Certificate issuance", done: false },
    ],
    documents: [
      { name: "WHO-GMP Certificate", version: "v2", status: "Endorsed", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
      { name: "NABL Heavy Metal Analysis", version: "v1", status: "Passed", statusClass: "text-emerald-700 bg-emerald-50 border-emerald-200" },
    ],
    latestMessage: {
      sender: "Meera Nair",
      date: "22 Oct 2026",
      content: "Physical submission completed at Kerala SLA. The certificate is queued for joint director signature.",
    },
  },
};

