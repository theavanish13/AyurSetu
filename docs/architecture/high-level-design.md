# AyurSetu Architecture – High-Level Design (HLD) & System Topology

**Document ID:** `AYU-ARCH-HLD-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-001`  
**Standard:** Enterprise Modular Monolith (AYUSH Statutory Compliance & Multi-Tenant B2B/B2C Platform)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Architectural Vision

AyurSetu is an integrated digital platform that bridges AYUSH regulatory consultancy, institutional B2B procurement, and compliant retail B2C commerce. The platform operates on a **Modular Monolith Architecture** hosted in an **npm Workspaces monorepo** orchestrated by **Turborepo**.

This architectural paradigm provides:
1. **Single Source of Truth:** Shared TypeScript types, data contracts, and Zod validation schemas across both frontends and the centralized backend.
2. **In-Process Performance:** Highly optimized, compile-time verified domain communication within NestJS without the network latency, serialization overhead, or distributed failure modes of microservices.
3. **Decoupled User Interfaces:** Dedicated Next.js 16 App Router applications for public marketplace visitors (`apps/web`) and back-office statutory compliance administrators (`apps/admin`).
4. **Multi-Tenant Boundary Isolation:** Strict tenant separation using row-level organization discriminators (`organizationId`), tenant context middleware, and attribute-based access control (ABAC).
5. **Progressive Verification & Statutory Guardrails:** Direct enforcement of Drugs & Cosmetics Act regulations (Form 24D/25D licensing, Schedule T GMP audit trails, Schedule E1 poison ingredient detection, Rule 161 labeling, and DPDPA 2023 data privacy).

---

## 2. System Context & Boundary Model (C4 Level 1)

The system context diagram below illustrates the interactions between AyurSetu external actors, internal applications, and external statutory and commercial third-party gateways:

```mermaid
flowchart TD
    subgraph Actors["External Stakeholders"]
        Buyer["Retail Consumer / Clinic Vaidya<br/>(Ananya Sharma)"]
        Mfr["AYUSH Manufacturer<br/>(Dr. Vikram Patel)"]
        Brand["Ayurvedic Brand Owner<br/>(Priya Nair)"]
        Dist["Wholesale Distributor<br/>(Rajesh Gupta)"]
        Consultant["Regulatory Consultant<br/>(Ramesh Menon)"]
        Admin["Compliance / Operations Admin<br/>(Officer Vikramaditya)"]
    end

    subgraph Platform["AyurSetu Platform Boundary (Monorepo)"]
        Web["Public Web Portal<br/>(apps/web : Next.js 16 / Port 3000)<br/>- 8-Category Catalogue<br/>- 3-Way Compare Matrix<br/>- 5-Step Seller Wizard<br/>- 15m Cart Stock Lock<br/>- st.quote RFQ Tray"]
        AdminApp["Admin Operations Console<br/>(apps/admin : Next.js 16 / Port 3001)<br/>- Split-Screen Verification Desk<br/>- Schedule E1 Moderation<br/>- 10-Stage Case Oversight<br/>- T+3 Financial Settlements<br/>- Tamper-Evident Audit Logs"]
        API["Centralized Backend API<br/>(apps/api : NestJS 11+ / Port 4000)<br/>- 20 Modular Domain Services<br/>- JWT & Tenant Guards<br/>- State Machine Engines<br/>- Pricing & Tax Calculators"]
        DB[("Primary Relational Database<br/>(PostgreSQL 16+)<br/>- Multi-Tenant Schema<br/>- GIN Full-Text Indexes<br/>- Check Constraints")]
        Cache[("In-Memory Cache & Locks<br/>(Redis 7+)<br/>- 15m Redlock Stock Hold<br/>- Session Token Families<br/>- Rate Limit Buckets")]
        Queue[("Asynchronous Job Queues<br/>(BullMQ Workers)<br/>- Webhook Reconciliation<br/>- License Expiry Crons<br/>- Email & SMS Dispatch")]
    end

    subgraph External["External Statutory & Commercial Gateways"]
        Razorpay["Razorpay Payment Gateway<br/>(UPI / Cards / Smart Collect Escrow)"]
        S3Storage["AWS S3 / Cloudflare R2<br/>(Presigned Direct File Vault)"]
        Comms["Notification Gateways<br/>(Resend / AWS SES / MSG91 DLT)"]
        Logistics["Logistics Partners<br/>(Shiprocket / Delhivery APIs)"]
        GovPortals["Statutory Portals<br/>(State AYUSH SLAs / NSDL / GSTN)"]
    end

    %% User Interactions
    Buyer -->|HTTPS / Port 3000| Web
    Mfr -->|HTTPS / Port 3000| Web
    Brand -->|HTTPS / Port 3000| Web
    Dist -->|HTTPS / Port 3000| Web
    Consultant -->|HTTPS / Port 3001| AdminApp
    Admin -->|HTTPS / Port 3001| AdminApp

    %% Application Interactions
    Web -->|REST over HTTPS / JSON| API
    AdminApp -->|REST over HTTPS / JSON| API
    API -->|Prisma ORM / Connection Pool| DB
    API -->|ioredis / TCP| Cache
    API -->|BullMQ Engine| Queue
    Queue -->|State Updates| DB

    %% External Gateway Integrations
    API -->|HMAC-SHA256 REST| Razorpay
    Razorpay -.->|Async Webhooks| API
    API -->|Presigned PUT/GET URLs| S3Storage
    Web -.->|Direct Binary Upload/Download| S3Storage
    AdminApp -.->|Direct Binary Upload/Download| S3Storage
    Queue -->|SMTP / HTTPS REST| Comms
    API -->|REST AWB Generation| Logistics
    Logistics -.->|Tracking Webhooks| API
    API -.->|Verification Cross-Checks| GovPortals
```

---

## 3. Application Tiering & Monorepo Topology (C4 Level 2)

AyurSetu organizes code across 3 deployable applications and 4 shared workspace packages:

```
ayursetu/
├── apps/
│   ├── web/           --> Public Next.js 16 App Router (B2C, B2B procurement, Seller Onboarding)
│   ├── admin/         --> Internal Next.js 16 App Router (Governance, Moderation, Case Desk)
│   └── api/           --> Centralized NestJS 11+ REST Backend (Modular Monolith)
├── packages/
│   ├── types/         --> Shared TypeScript interfaces, domain models, and Prisma types
│   ├── ui/            --> Shared shadcn/ui components, Ayurvedic theme tokens, Tailwind 4
│   ├── utils/         --> Shared HTTP client, math algorithms, crypto, and formatters
│   └── validations/   --> Shared Zod schemas (PAN, GSTIN, Form 25D, DTO contracts)
├── docs/              --> Specifications, tasks, architecture runbooks, and roadmap
└── docker-compose.prod.yml
```

### 3.1 Presentation Tier: Public Web (`apps/web`)
* **Framework:** Next.js 16 (React 19, App Router, React Server Components).
* **Port / Domain:** Port 3000 (`ayursetu.in`).
* **Key Workflows:**
  * **Public Marketplace:** 8 Ayurvedic categories, search with instant typo-tolerance, faceted filters, Product Detail Page with Latin binomials and classical citations.
  * **3-Way Product Comparison Matrix:** Side-by-side evaluation of actives, Samhita references, testing, and MOQs (`useCompareStore`).
  * **B2B Wholesale Portal:** Gated wholesale pricing, 8% volume discount on 5× MOQ orders, persistent multi-item RFQ builder (`st.quote`).
  * **Seller Onboarding:** 5-step registration wizard (Account $\rightarrow$ Business $\rightarrow$ Facility $\rightarrow$ Vault $\rightarrow$ Review).
  * **Client Regulatory Portal:** 10-stage regulatory case tracking stepper, dynamic fee calculator, 4-question classification checker.
  * **Commerce:** Shopping cart with 15-minute Redis inventory reservation lock, pincode serviceability check, Razorpay checkout, 5-stage order fulfillment tracking.

### 3.2 Presentation Tier: Admin Back-Office (`apps/admin`)
* **Framework:** Next.js 16 (React 19, App Router, Client-Side Data Grids).
* **Port / Domain:** Port 3001 (`admin.ayursetu.in`).
* **Key Workflows:**
  * **Seller Verification Review Desk:** Split-screen interface for side-by-side inspection of Form 25D/GMP certificates against statutory checklists.
  * **Product Moderation Desk:** Pre-scan detection of Schedule E1 poison ingredients and Magic Remedies Act prohibited claims.
  * **Regulatory Case Oversight:** Master caseload queue, SLA countdown timers, and consultant workload re-assignment (max 25 cases).
  * **Financial Settlement Desk:** T+3 seller payout review, bank IMPS/NEFT batch authorization, commission deduction, and GST ITC invoices.
  * **Forensic Audit Explorer:** Tamper-evident activity logs with colorized JSON diff inspection.

### 3.3 Logic Tier: Centralized Modular Backend (`apps/api`)
* **Framework:** NestJS 11+, Node.js 20+ LTS, TypeScript.
* **Port / Domain:** Port 4000 (`api.ayursetu.in/api/v1`).
* **Topology:** Modular Monolith comprising 20 decoupled business modules:
  1. `AuthModule`: Argon2id hashing, dual-token JWT rotation, OTP verification, Google OAuth 2.0.
  2. `OrganizationsModule`: Tenant provisioning, legal constitution, PAN/GSTIN validation.
  3. `UsersModule`: Profile management, role assignment, multi-tenant memberships.
  4. `VerificationModule`: 4-level progressive verification state engine and verified seller badging.
  5. `RegulatoryModule`: 6 core services, fee estimator, 10-stage case state machine.
  6. `DocumentsModule`: Presigned S3 upload/download, versioning (v1, v2), audit logs.
  7. `ProductsModule`: 8-category taxonomy, SKU variants, Schedule E1 poison detection engine.
  8. `CategoriesModule`: Ayurvedic hierarchy, classical texts, active product aggregation.
  9. `InventoryModule`: Multi-warehouse stock tracking, atomic PostgreSQL check constraints.
  10. `CartModule`: Cart management, Redis Redlock 15-minute stock reservation.
  11. `OrdersModule`: 5-stage fulfillment state machine, batch allocation, returns.
  12. `PaymentsModule`: Razorpay order creation, HMAC signature verification, escrow holds.
  13. `B2BModule`: Wholesale pricing tier engine (8% 5× MOQ discount), multi-item RFQ routing.
  14. `QuotationsModule`: Formal supplier quotations, comparison matrix, Purchase Order generation.
  15. `SettlementModule`: T+3 payout calculations, commission fees, GST tax invoicing.
  16. `SearchModule`: High-performance search indexing across Sanskrit and botanical names.
  17. `NotificationsModule`: Multi-channel dispatch (Email, SMS DLT, WhatsApp Cloud API).
  18. `AuditModule`: Asynchronous forensic logging with IP, user agent, and JSON diffs.
  19. `StorageModule`: S3/R2 presigned URL generation and local fallback.
  20. `AdminModule`: Executive analytics, KPI aggregations, and platform configurations.

### 3.4 Shared Libraries Tier (`packages/*`)
* **`@ayursetu/types`:** 100% strongly typed TypeScript contracts, enums (`PlatformRole`, `OrgRole`, `VerificationLevel`, `CaseStatus`, `OrderStatus`), and API response envelopes.
* **`@ayursetu/ui`:** Design tokens, Tailwind CSS 4 theme (`#0d3d29` Forest, `#297148` Leaf, `#dae8c3` Sage, `#8b5a09` Gold), accessible primitives, `<Gatekeeper>` RBAC component, and `PdfViewer`.
* **`@ayursetu/utils`:** Strongly-typed Axios API client, silent token refresh interceptors, fee math helpers, date formatters.
* **`@ayursetu/validations`:** Shared Zod schemas ensuring zero validation discrepancies between client forms and backend pipes.

---

## 4. Network Protocols & Communication Standard

All network interactions between clients, backend services, and external gateways follow strict communication protocols:

### 4.1 REST over HTTPS Protocol
* **Base URL:** `/api/v1/*`
* **Transport:** HTTPS / TLS 1.3 only, enforcing strict HTTP Strict Transport Security (HSTS).
* **Headers:**
  * `Authorization: Bearer <accessToken>`
  * `X-Organization-Id: <activeOrgUuid>` (Optional for tenant-scoped operations)
  * `X-Correlation-Id: <uuid>` (Propagated across all logs and response headers)
  * `Content-Type: application/json`

### 4.2 Standardized JSON Envelopes
Every API endpoint returns a standardized response envelope:

#### Successful Response (`ApiResponse<T>`):
```json
{
  "success": true,
  "data": {
    "id": "prd_01jb8f6k7m4v9q2x5z8a1c3e7g",
    "title": "Ashwagandha Ghan Satva 500mg",
    "mrpPrice": 599.00,
    "wholesaleMoq": 50,
    "verifiedLevel": 3
  },
  "meta": {
    "totalItems": 1,
    "timestamp": "2026-10-30T17:55:00.120Z",
    "correlationId": "cor_9f8e7d6c5b4a"
  }
}
```

#### Error Response (`ApiError`):
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_STOCK",
    "message": "Requested quantity exceeds available batch inventory",
    "details": [
      {
        "field": "quantity",
        "issue": "Only 12 units remaining in active stock"
      }
    ]
  },
  "timestamp": "2026-10-30T17:55:00.120Z",
  "correlationId": "cor_9f8e7d6c5b4a"
}
```

### 4.3 WebSocket Communication (Real-Time Subscriptions)
* **Protocol:** WebSockets over WSS (`/ws/*`).
* **Transport:** Socket.io / NestJS WebSockets Gateway.
* **Channels:**
  * `orders:<orderId>`: Real-time 5-stage fulfillment updates (Placed $\rightarrow$ Packed $\rightarrow$ Courier $\rightarrow$ Transit $\rightarrow$ Delivered).
  * `cases:<caseId>`: Instant client-consultant case messages and statutory SLA timer updates.
  * `admin:verifications`: Live alerts when high-priority Form 25D submissions arrive.

---

## 5. Multi-Tenant Isolation & Tenancy Architecture

AyurSetu enforces strict tenant segregation using a **Discriminator Column Multi-Tenancy Architecture** in PostgreSQL:

```mermaid
flowchart TD
    Req["Incoming HTTP Request<br/>Headers: Authorization + X-Organization-Id"] --> AuthGuard["1. JwtAuthGuard<br/>Validate Token Signature & Extract user.sub"]
    AuthGuard --> TenantGuard["2. OrganizationTenantGuard<br/>Query organization_members(user_id, org_id)<br/>Verify status == 'ACTIVE'"]
    TenantGuard --> ScopedContext["3. ExecutionContext Injection<br/>Inject req.organization & req.organizationRole"]
    ScopedContext --> ServiceCall["4. Domain Service Execution<br/>Filter: { where: { organizationId: req.organization.id } }"]
    ServiceCall --> DB[("PostgreSQL Database<br/>Enforces organization_id matching")]
```

### 5.1 Multi-Tenant Isolation Rules:
1. **Tenant Context Assertion:** Any route mutating or retrieving tenant data (`/products`, `/orders`, `/rfq`, `/vault`) MUST include the `OrganizationTenantGuard`.
2. **Implicit Scoping:** Queries automatically inject `where: { organizationId: req.organization.id }` via Prisma client extensions, making cross-tenant data leaks impossible at the ORM layer.
3. **Cross-Tenant Access Defense:** If a user in Organization A submits `X-Organization-Id: <Org_B_UUID>`, the guard checks the `organization_members` table, finds no active membership, and aborts with `403 Forbidden` before the controller is reached.
4. **Super Admin Exemption:** System Super Admins (`SUPER_ADMIN`) and Compliance Officers (`COMPLIANCE_OFFICER`) can inspect cross-tenant records strictly for statutory verification, with every access recorded in `audit_logs`.

---

## 6. Data Tier & Storage Segregation

| Data Classification | Storage Engine | Isolation Method | Retention / Backup Policy |
| :--- | :--- | :--- | :--- |
| **Relational Business Records** (Users, Orgs, Orders, Cases) | PostgreSQL 16+ | Row-level tenant discriminator + Foreign Key constraints | Daily encrypted GPG dumps to off-site S3; 30-day rolling retention; PITR enabled |
| **Volatile State & Locks** (15m cart reservation, sessions, rate limits) | Redis 7+ | Namespaced keys (`lock:inventory:<id>`, `session:<id>`) | In-memory with Redis AOF persistence; automated TTL expiration |
| **Sensitive Documents** (Form 25D, GMP, Aadhaar/PAN, COAs) | AWS S3 / Cloudflare R2 | Private bucket; SSE-KMS encryption; presigned URLs with 15m expiration | WORM (Write Once Read Many) compliant; immutable historical revisions |
| **Public Assets** (Product photos, category icons, public seals) | AWS S3 / Cloudflare R2 | Public CDN bucket with Cloudflare caching | Asset optimization, Brotli compression, edge caching |
| **Forensic Audit Trails** | PostgreSQL 16+ | Append-only `audit_logs` table; `ON DELETE RESTRICT` SQL constraint | 7-year statutory retention; tamper-evident cryptographic hash chain |

---

## 7. Statutory & Regulatory Architectural Guardrails

The architecture explicitly embeds compliance mechanisms mandated by Indian statutory authorities:

1. **Drugs and Cosmetics Act (1940) & ASU Rules:**
   * **Rule 158B (Formulations):** Classical formulations must record canonical textual authority (e.g. *Bhaishajya Ratnavali, Sharangadhara Samhita*).
   * **Rule 161 (Labeling):** Full disclosure of all ingredients with Latin binomials; PDP renders Latin botanical names alongside Sanskrit terminology.
   * **Schedule E1 (Poison Ingredients):** Automated checking engine scans ingredients during listing creation. Any product containing listed poisons (e.g. *Vatsanabha, Kuchla, Bhang*) is flagged with mandatory medical caution warnings and quarantined until admin moderation.
   * **Schedule T (Good Manufacturing Practices):** Level 3 verification requires verified factory inspection reports and valid GMP certification.
2. **Drugs and Magic Remedies (Objectionable Advertisements) Act:**
   * Automated text pre-scan filters customer reviews and product marketing copy against 54 scheduled disease claims (e.g. "cures diabetes", "cancer remedy"). Violations are held for administrative review.
3. **Digital Personal Data Protection Act (DPDPA 2023):**
   * PII encryption at rest using AES-256.
   * User consent artifacts recorded during registration.
   * Right to erasure and data portability endpoints architected into the `UsersModule`.

---

## 8. Architectural Traceability Matrix

| Requirement / Prototype Feature | Architectural Implementation Component | Verification Artifact |
| :--- | :--- | :--- |
| 5-Step Seller Registration Wizard | `apps/web/src/features/onboarding/` + `VerificationModule` | `AYU-ROLE-008.md` |
| 4 Progressive Verification Levels | `VerificationModule` + `apps/admin/src/features/verifications/` | `AYU-VRF-004.md` |
| 10-Stage Regulatory Case State Machine | `RegulatoryModule.CaseStateMachine` + `apps/web/src/features/regulatory/` | `AYU-REG-005.md` |
| 8-Category Ayurvedic Taxonomy | `CategoriesModule` + `packages/types/src/categories.ts` | `AYU-CAT-001.md` |
| Schedule E1 Poison Detection | `ProductsModule.ScheduleE1CheckerService` | `AYU-CAT-003.md` |
| 3-Way Product Comparison Matrix | `apps/web/src/features/marketplace/` (`useCompareStore`) | `AYU-MKT-003.md` |
| 15-Minute Cart Inventory Reservation | `CartModule` + Redis Redlock (`lock:inventory:<id>`) | `AYU-MKT-004.md` |
| Wholesale 5× MOQ 8% Volume Discount | `B2BModule.PricingService` | `AYU-B2B-002.md` |
| Multi-Item RFQ Builder (`st.quote`) | `apps/web/src/features/b2b/` (`useQuoteStore`) + `B2BModule` | `AYU-B2B-003.md` |
| 5-Stage Order Tracking Lifecycle | `OrdersModule.OrderStateMachine` + `apps/web/src/features/orders/` | `AYU-ORD-001.md` |
| Dropped Webhook Auto-Reconciliation | `PaymentsModule.ReconciliationWorker` (BullMQ cron) | `AYU-ORD-003.md` |
| T+3 Seller Settlement Payouts | `SettlementModule` + Bank Payout Batch Engine | `AYU-ORD-005.md` |
| Split-Screen Verification Desk | `apps/admin/src/features/verifications/` + `PdfViewer` | `AYU-VRF-006.md` |
| Tamper-Evident Forensic Audit Logs | `AuditModule.AuditLogInterceptor` | `AYU-BE-010.md` |

