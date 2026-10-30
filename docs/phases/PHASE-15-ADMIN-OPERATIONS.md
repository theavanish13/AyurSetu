# PHASE 15 – Admin Operations & Platform Management

**Phase Number:** 15  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the internal administrative back-office console (`apps/admin`). It provides platform executives, compliance officers, and operations managers with system oversight: KPI dashboards, user & tenant management, commission fee configuration, regulatory case balancing, product moderation, dispute arbitration, financial settlement approvals, CMS pharmacopeia management, and immutable forensic audit logs.

---

## 2. Parallel Development Strategy

* **Admin APIs First:** Administrative queries, bulk operations, and audit log exploration endpoints are codified before building UI tables.
* **Component Workstreams:** Moderation queues, case oversight desks, and analytics widgets are developed in parallel.

---

## 3. Tasks & Subtasks Breakdown

### AYU-ADM-001 – Admin Executive KPI Dashboard & Operations Metrics

**Description:** Build the primary executive dashboard in apps/admin displaying real-time platform KPIs, volume charts, SLA countdowns, and alerts.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-001-01 | Implement GET /admin/analytics/overview aggregating GMV, active cases, pending verifications, and SLA breaches | BACKEND |
| AYU-ADM-001-02 | Build StatCards widget row (Gross Merchandise Value, Active Regulatory Cases, Verified Sellers, Monthly Growth) | FRONTEND |
| AYU-ADM-001-03 | Implement revenue and order volume trend charts using Recharts | FRONTEND |
| AYU-ADM-001-04 | Build UrgentAlertsPanel highlighting cases with <24h SLA remaining and stalled verification submissions | FRONTEND |
| AYU-ADM-001-05 | Implement auto-refresh toggle polling analytics data every 60 seconds | FRONTEND |
| AYU-ADM-001-06 | Write Playwright tests verifying dashboard loading and metric card rendering | TESTING |

**Acceptance Criteria:**
* Executive dashboard renders real-time platform metrics and volume trends
* Urgent SLA alerts clearly surfaced to prevent operational delays

**Deliverables:**
* Admin dashboard in apps/admin/src/features/dashboard/

---
### AYU-ADM-002 – User & Organization Management Console UI

**Description:** Build the user and tenant management directory allowing administrators to inspect profiles, memberships, statuses, and permissions.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-002-01 | Implement UsersDataTable with search, role filter, status badge (ACTIVE/SUSPENDED), and pagination | FRONTEND |
| AYU-ADM-002-02 | Implement OrganizationsDataTable displaying legal name, constitution, PAN, GSTIN, and verification level | FRONTEND |
| AYU-ADM-002-03 | Build UserDetailDrawer allowing admin to suspend/reactivate account and inspect active tenant memberships | FRONTEND |
| AYU-ADM-002-04 | Build OrganizationDetailDrawer displaying linked members, uploaded documents, and active product listings | FRONTEND |
| AYU-ADM-002-05 | Implement administrative status override action requiring mandatory justification memo | BACKEND |
| AYU-ADM-002-06 | Write Playwright tests verifying user search, filtering, and suspension action | TESTING |

**Acceptance Criteria:**
* Administrators can search, filter, and inspect all users and organizations
* Status modifications enforce mandatory justification notes and record audit logs

**Deliverables:**
* User/Org console in apps/admin/src/features/users/ and apps/admin/src/features/organizations/

---
### AYU-ADM-003 – Platform Fee Configuration & Commission Rate Management

**Description:** Implement settings management allowing platform heads to configure B2C retail commissions, B2B wholesale rates, and service fees.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-005
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-003-01 | Implement PlatformConfigService storing commission percentages, payment gateway fees, and GST tax slabs | BACKEND |
| AYU-ADM-003-02 | Build FeeSettingsPage in apps/admin allowing modification of B2C commission (default 8%) and B2B rate (default 3.5%) | FRONTEND |
| AYU-ADM-003-03 | Support category-specific commission overrides (e.g. 5% for Bulk Raw Botanicals; 10% for Ayurvedic Cosmetics) | BACKEND |
| AYU-ADM-003-04 | Implement fee change audit log capturing previous vs updated rates and effective timestamp | BACKEND |
| AYU-ADM-003-05 | Write tests validating that fee updates apply to subsequent transactions without affecting existing orders | TESTING |

**Acceptance Criteria:**
* Platform commissions and category overrides configurable from admin UI
* Rate changes applied seamlessly to future transactions

**Deliverables:**
* Settings module in apps/admin/src/features/settings/

---
### AYU-ADM-004 – Regulatory Case Oversight & Consultant Workload Management UI

**Description:** Build the centralized operations desk for monitoring active consultancy cases, redistributing caseloads, and handling escalations.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-REG-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-004-01 | Implement CaseMasterQueue table with status filters across all 10 stages, SLA filters, and search | FRONTEND |
| AYU-ADM-004-02 | Build ConsultantWorkloadCard grid showing active case counts per consultant against the 25-case threshold | FRONTEND |
| AYU-ADM-004-03 | Implement BulkReassignModal allowing transfer of cases from departing or overloaded consultants | FRONTEND |
| AYU-ADM-004-04 | Provide manual stage advance override button with mandatory admin sign-off | FRONTEND |
| AYU-ADM-004-05 | Display statutory query countdown timers with red alerts for queries expiring within 48 hours | FRONTEND |
| AYU-ADM-004-06 | Write Playwright tests verifying case reassignment and SLA filter operations | TESTING |

**Acceptance Criteria:**
* Operations heads have complete visibility into consultant workloads and SLA deadlines
* Cases can be reassigned with zero loss of client history or files

**Deliverables:**
* Case oversight in apps/admin/src/features/regulatory/CaseOversight.tsx

---
### AYU-ADM-005 – Product Moderation & Compliance Desk UI

**Description:** Build the comprehensive compliance inspection desk for auditing SKU formulations, Latin binomials, and Schedule E1 flags.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-003
* AYU-CAT-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-005-01 | Implement ProductModerationQueue displaying unapproved submissions ordered by submission date | FRONTEND |
| AYU-ADM-005-02 | Display ScheduleE1Flag banner prominently highlighting restricted botanical or mineral ingredients | FRONTEND |
| AYU-ADM-005-03 | Implement split-screen formulation review comparing submitted ingredients to Pharmacopeia standards | FRONTEND |
| AYU-ADM-005-04 | Build label artwork zoom viewer checking mandatory Rule 161 font sizes and warning text | FRONTEND |
| AYU-ADM-005-05 | Implement Approve & Reject action dialogs with pre-formatted statutory rejection memo templates | FRONTEND |
| AYU-ADM-005-06 | Write Playwright tests verifying moderation desk inspection and decision actions | TESTING |

**Acceptance Criteria:**
* Compliance officers can inspect ingredients, Schedule E1 flags, and label artwork side-by-side
* Decisions enforce Level 4 verification clearance

**Deliverables:**
* Moderation desk in apps/admin/src/features/moderation/

---
### AYU-ADM-006 – Seller Verification Queue & Entity Review Desk UI

**Description:** Build the administrative review queue for evaluating manufacturer and distributor onboarding dossiers (Level 1-3).

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-004
* AYU-VRF-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-006-01 | Implement SellerVerificationQueue displaying pending organizations sorted by SLA | FRONTEND |
| AYU-ADM-006-02 | Display NSDL PAN and GSTIN automated validation status badges (Match Confirmed / Discrepancy) | FRONTEND |
| AYU-ADM-006-03 | Display side-by-side Form 25D manufacturing licence PDF viewer with premise address verification | FRONTEND |
| AYU-ADM-006-04 | Implement GrantVerifiedBadge modal updating organization status to VERIFIED and level to 3 | FRONTEND |
| AYU-ADM-006-05 | Implement DeficiencyNotice modal allowing selection of deficient items (e.g. "Illegible license copy") | FRONTEND |
| AYU-ADM-006-06 | Write Playwright tests verifying seller verification approval and deficiency workflows | TESTING |

**Acceptance Criteria:**
* Verification desk provides side-by-side entity inspection tools
* Approvals award the Verified Seller Badge; rejections dispatch deficiency memos

**Deliverables:**
* Verification queue in apps/admin/src/features/verifications/

---
### AYU-ADM-007 – Order Dispute Arbitration & Mediation Workflow

**Description:** Implement the dispute resolution workspace for mediating returns, transit damages, and non-delivery escalations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-007-01 | Implement DisputeQueue displaying active disputes between buyers and sellers with SLA timers | FRONTEND |
| AYU-ADM-007-02 | Display buyer damage photos alongside seller packing video proofs | FRONTEND |
| AYU-ADM-007-03 | Implement arbitration action: "Force Refund Buyer", "Release Funds to Seller", "Split Liability" | BACKEND |
| AYU-ADM-007-04 | Execute Razorpay refund or escrow release immediately upon arbitration decision | BACKEND |
| AYU-ADM-007-05 | Write tests validating dispute arbitration outcomes and financial ledger balance | TESTING |

**Acceptance Criteria:**
* Dispute desk allows fair mediation with evidence inspection
* Decisions execute refunds or fund releases automatically

**Deliverables:**
* Dispute arbitration in apps/admin/src/features/disputes/

---
### AYU-ADM-008 – Financial Ledger & Payout Approval Desk

**Description:** Build the financial settlement workspace allowing finance officers to review T+3 payout batches and approve disbursements.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-008-01 | Implement PayoutBatchTable showing pending seller disbursements, commission deductions, and GST | FRONTEND |
| AYU-ADM-008-02 | Display seller bank account verification status (Penny-drop test confirmed) | FRONTEND |
| AYU-ADM-008-03 | Implement ApproveBatchDisbursement button triggering bulk bank payout API execution | FRONTEND |
| AYU-ADM-008-04 | Generate consolidated daily settlement report (CSV/PDF) for accounting records | BACKEND |
| AYU-ADM-008-05 | Write tests verifying payout approval validation and batch generation | TESTING |

**Acceptance Criteria:**
* Finance officers can review and authorize daily settlement payouts
* Bank payout batches generated with exact commission and tax deductions

**Deliverables:**
* Finance desk in apps/admin/src/features/finance/

---
### AYU-ADM-009 – CMS, Knowledge Base & Classical Pharmacopeia Management

**Description:** Implement content management for classical Ayurvedic pharmacopeia references, statutory notices, FAQs, and articles.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-009-01 | Implement CMSArticle editor with markdown/rich-text support, SEO meta tags, and category tagging | FRONTEND |
| AYU-ADM-009-02 | Implement ClassicalReferenceManager allowing admin to curate Samhita citations, chapters, and slokas | FRONTEND |
| AYU-ADM-009-03 | Implement StatutoryCircularsPublisher publishing Ministry of AYUSH notifications and legal updates | FRONTEND |
| AYU-ADM-009-04 | Build public KnowledgeBase in apps/web displaying searchable regulatory guides and pharmacopeia terms | FRONTEND |
| AYU-ADM-009-05 | Write tests verifying CMS content publishing and public rendering | TESTING |

**Acceptance Criteria:**
* Pharmacopeia citations and statutory notices manageable from admin console
* Public knowledge base renders published articles with SEO tags

**Deliverables:**
* CMS module in apps/admin/src/features/cms/ and apps/web/src/features/knowledge/

---
### AYU-ADM-010 – Immutable Audit Log Explorer UI

**Description:** Build the forensic audit trail explorer allowing security officers to filter, search, and inspect chronological system mutations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-010
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-010-01 | Implement AuditLogTable with filters by actorId, action, targetResource, date range, and IP address | FRONTEND |
| AYU-ADM-010-02 | Build JsonDiffModal displaying side-by-side colorized diff (previousState vs newState) for mutated records | FRONTEND |
| AYU-ADM-010-03 | Implement tamper-evident cryptographic hash verification ensuring audit records are unaltered | BACKEND |
| AYU-ADM-010-04 | Provide CSV/JSON export of filtered audit logs for statutory compliance audits | FRONTEND |
| AYU-ADM-010-05 | Write tests asserting that audit log explorer filters return accurate matching records | TESTING |

**Acceptance Criteria:**
* Security officers can explore complete forensic history with JSON diff visualization
* Audit trail verified as tamper-evident and exportable

**Deliverables:**
* Audit explorer in apps/admin/src/features/audit/

---
### AYU-ADM-011 – System Health, Queues & Error Monitoring UI

**Description:** Implement real-time monitoring of BullMQ queue depths, database connection pool metrics, and error rates.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-008
* AYU-ARCH-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-011-01 | Implement BullBoard dashboard integration accessible to administrators at /admin/queues | FRONTEND |
| AYU-ADM-011-02 | Display active, waiting, completed, and failed job counts across all background workers | FRONTEND |
| AYU-ADM-011-03 | Provide one-click "Retry Failed Job" and "Purge Dead Letter Queue" controls | FRONTEND |
| AYU-ADM-011-04 | Display PostgreSQL active connection pool gauge and slow query log summary | FRONTEND |
| AYU-ADM-011-05 | Test queue monitoring under simulated background job failures | TESTING |

**Acceptance Criteria:**
* Real-time visibility into BullMQ queue health and worker performance
* Failed jobs inspectable and retryable from dashboard

**Deliverables:**
* Health dashboard in apps/admin/src/features/health/

---
### AYU-ADM-012 – Admin Operations E2E Test Suite

**Description:** Write comprehensive automated test suites verifying all administrative workflows, moderation actions, and governance controls.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-001
* AYU-ADM-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-012-01 | Write Playwright test verifying seller verification approval and verified badge grant | TESTING |
| AYU-ADM-012-02 | Write Playwright test verifying product moderation approval and Schedule E1 flag detection | TESTING |
| AYU-ADM-012-03 | Write Playwright test verifying case reassignment and consultant caseload update | TESTING |
| AYU-ADM-012-04 | Write test asserting that non-admin callers cannot access administrative endpoints (403 Forbidden) | TESTING |
| AYU-ADM-012-05 | Achieve >85% E2E test coverage across admin operations console | TESTING |

**Acceptance Criteria:**
* All administrative operations pass automated E2E tests
* Security boundaries strictly enforced across all back-office routes

**Deliverables:**
* Admin tests in apps/admin/e2e/admin.spec.ts
