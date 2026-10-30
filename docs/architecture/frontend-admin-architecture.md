# AyurSetu Architecture – Admin Dashboard (Next.js 16) Blueprint

**Document ID:** `AYU-ARCH-ADMIN-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-005`  
**Standard:** Enterprise Next.js 16 App Router (React 19 / Tailwind CSS 4 / shadcn/ui / TanStack Table v8 / TanStack Query v5 / Zustand)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (Admin Verification Desk & Moderation Suite)  

---

## 1. Executive Summary & Design Scope

The Admin Dashboard Application (`apps/admin`) is the mission-critical internal operations console for AyurSetu regulatory officers, compliance auditors, marketplace category managers, assigned senior consultants, and platform super-administrators. Unlike consumer web applications, `apps/admin` prioritizes **information density**, **zero-latency split-screen audit workflows**, **keyboard navigation**, and **strict role-based access control (RBAC)** across multi-tenant regulatory and marketplace domains.

Built on **Next.js 16 App Router** and **React 19**, `apps/admin` operates as a secure single-tenant administration client communicating with the centralized NestJS backend API over authenticated TLS/HTTPS channels with signed JWTs and tenant-discriminating headers.

---

## 2. Administrative Route Hierarchy & Role-Gated Access Control

The route tree is structured inside `apps/admin/src/app/` using nested route groups and layout guards:

```
apps/admin/src/app/
├── (auth)/
│   ├── login/page.tsx                     <-- Admin 2FA / WebAuthn Login Portal
│   └── layout.tsx                         <-- Minimal Unauthenticated Auth Shell
│
└── (dashboard)/                           <-- Gated Administrative Workspace
    ├── layout.tsx                         <-- Root Admin Shell (Sidebar, Command Palette, TopBar)
    ├── page.tsx                           <-- Operations Command Center (System Overview KPIs)
    │
    ├── verification/                      <-- Statutory Verification Desk
    │   ├── page.tsx                       <-- Pending Verifications Queue (Mfrs & Distributors)
    │   └── [orgId]/page.tsx               <-- Split-Screen Document & License Audit Desk
    │
    ├── moderation/                        <-- Product Catalog Moderation Suite
    │   ├── page.tsx                       <-- Product Review Queue (New Submissions & Edits)
    │   └── [productId]/page.tsx           <-- Ingredient & Claims Review Desk (Schedule E1 Alerts)
    │
    ├── regulatory/                        <-- Regulatory Caseload Oversight
    │   ├── cases/
    │   │   ├── page.tsx                   <-- 10-Stage Case Oversight Grid (SLAs, Timelines)
    │   │   └── [caseId]/page.tsx          <-- Case Supervision & Auditor Override Desk
    │   ├── consultants/
    │   │   ├── page.tsx                   <-- Consultant Roster & Workload Capacity Matrix
    │   │   └── [consultantId]/page.tsx    <-- Caseload Distribution & Performance Metrics
    │   └── services/page.tsx              <-- Statutory Service Pricing & SLA Configuration
    │
    ├── marketplace/                       <-- Marketplace Operations
    │   ├── orders/page.tsx                <-- Unified B2C & B2B Orders Oversight & Escrow Holds
    │   ├── rfq/page.tsx                   <-- B2B RFQ Tender Monitoring & Dispute Desk
    │   ├── categories/page.tsx            <-- 8-Category Taxonomy & Attribute Schema Editor
    │   └── inventory/page.tsx             <-- Multi-Tenant Stock Reservation Monitor (15m Locks)
    │
    ├── users/                             <-- Identity & Access Governance
    │   ├── page.tsx                       <-- Platform Users Roster (Vaidyas, Sellers, Consumers)
    │   └── [userId]/page.tsx              <-- User Dossier, Activity Log, and Role Assignment
    │
    ├── organizations/                     <-- Enterprise Tenants Management
    │   ├── page.tsx                       <-- Registered Manufacturers & Distributor Orgs
    │   └── [orgId]/page.tsx               <-- Tenant Configuration & API Quotas
    │
    ├── finance/                           <-- Escrow, Invoicing & Commissions
    │   ├── settlements/page.tsx           <-- Seller Payouts & Commission Reconciliation
    │   └── quotations/page.tsx            <-- Regulatory Fee Quotations & GST Invoicing
    │
    └── audit-logs/page.tsx                <-- Immutable Statutory & Security Audit Trail
```

### 2.1 Role-Based Route Gatekeeper Matrix

All routes enforce strict role gating evaluated at both the Next.js `middleware.ts` proxy boundary and the Client Component `<AdminGatekeeper>` layer:

```mermaid
graph TD
    User["Admin User Request"] --> Middleware["Next.js Edge Middleware"]
    Middleware --> SessionCheck{"Valid JWT & 2FA?"}
    SessionCheck -- No --> Login["Redirect to /login"]
    SessionCheck -- Yes --> RoleCheck{"Check RBAC Permissions"}

    RoleCheck -- SUPER_ADMIN --> AllAccess["Full Access: All Operational Desks"]
    RoleCheck -- COMPLIANCE_OFFICER --> VerificationDesk["Access: /verification, /moderation, /audit-logs"]
    RoleCheck -- REGULATORY_ADMIN --> RegulatoryDesk["Access: /regulatory/*, /verification, /finance/quotations"]
    RoleCheck -- MARKETPLACE_ADMIN --> MarketplaceDesk["Access: /marketplace/*, /moderation, /finance/settlements"]
    RoleCheck -- SENIOR_CONSULTANT --> ConsultantDesk["Access: /regulatory/cases (Assigned Scopes Only)"]
```

| Route Segment | `SUPER_ADMIN` | `REGULATORY_ADMIN` | `MARKETPLACE_ADMIN` | `COMPLIANCE_OFFICER` | `SENIOR_CONSULTANT` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `/` (Command Center) | Full | Full | Full | Full | Limited |
| `/verification/*` | Full | Full | View Only | Full (Audit & Sign) | Denied |
| `/moderation/*` | Full | View Only | Full | Full (AYUSH Claims) | Denied |
| `/regulatory/cases/*` | Full | Full | Denied | View Only | Assigned Only |
| `/regulatory/consultants/*` | Full | Full | Denied | Denied | Denied |
| `/marketplace/*` | Full | Denied | Full | View Only | Denied |
| `/users/*` | Full | View Only | View Only | View Only | Denied |
| `/organizations/*` | Full | Full | Full | View Only | Denied |
| `/audit-logs/*` | Full | View Only | View Only | Full | Denied |

---

## 3. Split-Screen Statutory Verification Desk Architecture

The Split-Screen Verification Desk (`/verification/[orgId]`) is designed specifically for rapid statutory inspection of **Form 25D** manufacturing licenses, **GMP (Schedule T)** certificates, **COA NABL reports**, and **GSTIN/PAN** identities side-by-side with statutory extraction forms.

```mermaid
graph LR
    subgraph SplitScreenContainer["Split-Screen Verification Desk (/verification/[orgId])"]
        subgraph LeftPane["Left Pane (55% Width) - Statutory Document Canvas"]
            DocSelector["Document Selector Tabs<br/>(Form 25D | Schedule T GMP | NABL COA | GSTIN)"]
            DocViewer["High-Resolution Document Canvas<br/>(PDF.js / DeepZoom Image Viewer)"]
            DocTools["Viewer Toolbar<br/>(Zoom, Pan, Rotate, Invert, OCR Text Layer)"]
        end

        subgraph RightPane["Right Pane (45% Width) - Verification Action Console"]
            ExtractionForm["Metadata Cross-Examination Form<br/>(License No, Valid Until, Issuing SLA)"]
            Checklist["Statutory Checklist<br/>[x] Active Schedule T GMP<br/>[x] Qualified Ayurvedic Vaidya In-Charge<br/>[x] No Regulatory Bans"]
            LevelSelector["Verification Level Decision<br/>(Level 1 Unverified -> Level 4 Premium AYUSH)"]
            ActionButtons["Audit Actions<br/>[Approve & Sign] [Reject with Reason] [Request Clarification]"]
        end
    end

    DocSelector --> DocViewer
    DocViewer --> DocTools
    ExtractionForm --> Checklist
    Checklist --> LevelSelector
    LevelSelector --> ActionButtons
```

### 3.1 Document Viewer Specification:
* **Zero-Download Secure Streaming:** Documents are streamed from backend pre-signed S3 URLs directly into an encrypted HTML5 canvas/PDF.js viewer with watermark overlays (`Confidential – AyurSetu Compliance Officer Audit – [Timestamp]`).
* **Side-by-Side OCR Text Diffing:** Extracted optical character recognition (OCR) fields from uploaded Form 25D documents are automatically aligned with the applicant's entered form values. Any mismatch in License Number or Validity Date is flagged with an amber warning badge.
* **Audit Signature Token:** Upon clicking `[Approve & Sign]`, the compliance officer's session credentials generate an immutable audit log entry in the NestJS `AuditModule` with the officer's ID, timestamp, IP address, and cryptographic SHA-256 hash of the audited certificate.

---

## 4. High-Density Enterprise Data Grid & State Synchronization

To handle thousands of products, orders, and regulatory cases, `apps/admin` integrates **TanStack Table v8** synchronized bi-directionally with the browser URL using **`nuqs` (Type-Safe Search Param State)**.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Operations Auditor
    participant UI as TanStack Table Grid
    participant URL as Next.js URL SearchParams
    participant Query as TanStack Query Cache
    participant API as NestJS Backend API

    Admin->>UI: Selects Filter: status=UNDER_REVIEW & level=LEVEL_3 & sort=slaCountdown:asc
    UI->>URL: Updates URL: /regulatory/cases?page=1&pageSize=25&status=UNDER_REVIEW&sort=slaCountdown:asc
    URL->>Query: Triggers Query Invalidation with URL Search Params
    Query->>API: GET /api/v1/regulatory/cases?page=1&pageSize=25&status=UNDER_REVIEW&sort=slaCountdown:asc
    API-->>Query: Returns Paginated Response { data: [...], meta: { total: 142, totalPages: 6 } }
    Query-->>UI: Renders High-Density Table (Virtual Rows)
    Note over UI: URL can be bookmarked or shared with team with identical grid state preserved!
```

### 4.1 Data Grid Features:
1. **Virtual Scrolling (`@tanstack/react-virtual`):** Capable of rendering 10,000+ rows smoothly without DOM bloating.
2. **Multi-Column Filtering & Sorting:** Dynamic sorting by SLA urgency, submission date, applicant organization, and verification status.
3. **URL State Synchronization:** All table states (search query, facet filters, active column visibility, page index, and sort directions) are mirrored in URL search parameters. Sharing an admin link preserves the exact filtered view for another auditor.
4. **Bulk Action Toolbar:** Floating multi-select action bar for bulk approvals, consultant reassignments, and CSV/Excel export generation.

---

## 5. Product Moderation Desk & Schedule E1 Poison Engine

The Product Moderation Desk (`/moderation/[productId]`) enforces India's **Drugs & Cosmetics Act (Rule 161)** and the **Schedule E1 Poisonous Substances List**.

```mermaid
flowchart TD
    ProductSubmission["New Ayurvedic Product Submitted for Review"] --> Parser["Botanical & Chemical Ingredient Parser"]
    Parser --> E1Check{"Matches Schedule E1 Poisons?<br/>(Vatsanabha, Bhang, Gunja, Kupilu, etc.)"}
    
    E1Check -- Yes --> FlagPoison["Red Warning Banner:<br/>Contains Schedule E1 Poison.<br/>Mandatory: 'Caution: To be taken under medical supervision'"]
    E1Check -- No --> CheckClaims{"Scans Indications & Claims"}

    CheckClaims -- Magic Remedies Match --> FlagViolation["Amber Warning Banner:<br/>Prohibited claim detected under Drugs and Magic Remedies Act 1954"]
    CheckClaims -- Clean Claims --> ReadyReview["Green Status: Ready for Pharmacopeial Verification"]

    FlagPoison --> ModerationConsole["Compliance Officer Moderation Desk"]
    FlagViolation --> ModerationConsole
    ReadyReview --> ModerationConsole

    ModerationConsole --> Decision{"Officer Action"}
    Decision -- Approve --> AwardLevel["Award Verification Level (1 to 4)"]
    Decision -- Reject --> SendNotice["Dispatch Rejection with Regulatory Rule Citation"]
    Decision -- Flag --> RequestCOA["Demand Additional NABL Batch Test Report"]
```

### 5.1 Automated Schedule E1 Ingredient Detection:
The moderation desk evaluates every listed active ingredient against the 21 plant, 3 animal, and 8 mineral substances listed under **Schedule E(1)**:
* **High-Risk Botanicals:** *Aconitum chasmanthum* (Vatsanabha), *Cannabis sativa* (Bhang/Vijaya), *Strychnos nux-vomica* (Kupilu), *Abrus precatorius* (Gunja), *Datura metel* (Dhattura), *Semecarpus anacardium* (Bhallataka).
* **Automated Packaging Checks:** If an E1 ingredient is detected, the UI enforces that the packaging preview displays the mandatory statutory warning box: `"Caution: To be taken under medical supervision only"` printed in both English and Hindi.
* **Verification Level Assignment:**
  * **Level 1 (Unverified / Self-Claimed):** Basic listing, no document audit.
  * **Level 2 (Identity & GSTIN Verified):** Basic business identity confirmed.
  * **Level 3 (AYUSH State Licensed Facility):** Valid Form 25D and Schedule T GMP verified.
  * **Level 4 (Premium / Full NABL Batch Tested):** Independent NABL laboratory COA verified with batch traceability.

---

## 6. Regulatory Caseload Oversight & Consultant Workload Matrix

To guarantee adherence to citizen service charters and statutory SLAs (e.g. 15-day application turnaround), the Regulatory Supervision Module (`/regulatory/consultants`) visualizes auditor capacity and case velocity:

```mermaid
graph TD
    subgraph CapacityMatrix["Consultant Workload Balancing Engine"]
        C1["Dr. R. Sharma (Senior Vaidya)<br/>Active Cases: 8 / Max: 10<br/>Status: Healthy (80%)"]
        C2["Dr. A. Verma (GMP Specialist)<br/>Active Cases: 10 / Max: 10<br/>Status: Overloaded (100%) - Gated"]
        C3["Dr. S. Nair (Export & COPP)<br/>Active Cases: 4 / Max: 10<br/>Status: Available (40%)"]
    end

    NewCase["Inbound Regulatory Application<br/>(Service: AYU-SRV-EXP Export COPP)"] --> AutoAssign["Caseload Balancing Dispatcher"]
    AutoAssign -->|Evaluates Expertise & Capacity| C3
    AutoAssign -.->|Locked Due to Capacity| C2
```

### 6.1 Supervision & Re-Assignment Desk:
* **10-Stage Case Tracker:** Visualizes the progression across all 10 case stages (`APPLICATION_SUBMITTED`, `DOCUMENT_VERIFICATION`, `TECHNICAL_REVIEW`, `QUERY_RAISED`, `QUERY_RESPONDED`, `STATUTORY_FILING`, `INSPECTION_SCHEDULED`, `SCRUTINY_PASSED`, `LICENSE_GRANTED`, `CASE_COMPLETED`).
* **SLA Countdown & Escalation Alerts:** Real-time countdown clock on active cases. Cases within 48 hours of SLA breach are promoted to the priority escalation tray with audio/visual warnings.
* **One-Click Re-Assignment:** Administrators can re-assign cases between consultants with automated Slack/email notifications and seamless transfer of consultation notes and draft submissions.

---

## 7. Administrative Client State & Data Architecture

```mermaid
graph TD
    subgraph StateManagement["Admin State Architecture"]
        URLState["nuqs / URL SearchParams<br/>(Filters, Pagination, Sort, Active Tab, Inspector Mode)"]
        ServerCache["TanStack Query v5<br/>(Paginated Tables, Audit Logs, Case Details, Metrics)"]
        UIStore["Zustand useAdminUIStore<br/>(Sidebar Collapse, Dark/Light Mode, Split Pane Proportions)"]
        CommandStore["Zustand useCommandPaletteStore<br/>(Global Cmd+K Quick Navigation & Search)"]
    end

    URLState --> TanStackTable["TanStack Table Component"]
    ServerCache --> TanStackTable
    UIStore --> AdminLayout["Admin Root Shell"]
    CommandStore --> GlobalCmdK["Cmd+K Command Palette"]
```

### 7.1 State Partitioning Rules:
* **All Grid Filters in URL:** Eliminates lost state when navigating back or refreshing.
* **Optimistic Status Transitions:** When an auditor approves or flags a document, the UI updates the row badge immediately while the backend transaction finalizes.
* **Hotkeys & Keyboard Navigation:**
  * `Cmd + K` / `Ctrl + K`: Global omnibar for searching organizations, license numbers, products, and case IDs.
  * `J` / `K`: Move between queue items in split-screen review mode.
  * `A`: Approve active item.
  * `R`: Open rejection dialog.

---

## 8. Summary of Architectural Compliance

This Administrative Blueprint satisfies all specifications of Task `AYU-ARCH-005`:
1. Full administrative route tree with nested navigation and RBAC gatekeeper policies.
2. High-performance split-screen Form 25D/GMP statutory verification desk with OCR diffing.
3. Virtualized data grid with type-safe URL synchronization via `nuqs` and TanStack Table v8.
4. Product moderation desk with automated Schedule E1 poison alerts and Magic Remedies checks.
5. 10-stage regulatory case oversight and consultant capacity load balancing.

