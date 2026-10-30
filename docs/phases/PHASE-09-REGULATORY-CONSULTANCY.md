# PHASE 09 – Regulatory Consultancy Platform

**Phase Number:** 09  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the complete Regulatory Consultancy business domain defined in the prototype. It delivers the 6 core regulatory services, dynamic fee estimator calculation, the 4-question interactive classification checker, the 10-stage regulatory case state machine, consultant workload balancing, milestone quotations, and statutory query resolution.

---

## 2. Parallel Development Strategy

* **State Machine & Rules First:** The 10-stage case transition rules, fee estimator math, and classification decision trees are finalized in backend services.
* **Dual Workspaces:** Client portal screens (apps/web) and consultant case review desks (apps/admin) are built in parallel.

---

## 3. Tasks & Subtasks Breakdown

### AYU-REG-001 – 6 Core Regulatory Services Catalog

**Description:** Implement the regulatory service catalog API and UI supporting the 6 core AYUSH services established in the prototype.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-004
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-001-01 | Seed and model the 6 core services: mfg, loan, class, label, gmp, export | DATABASE |
| AYU-REG-001-02 | Implement GET /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees | BACKEND |
| AYU-REG-001-03 | Implement RegulatoryServiceCards component in apps/web displaying services with iconography and turnaround days | FRONTEND |
| AYU-REG-001-04 | Implement ServiceDetailModal showing statutory documentation prerequisites and step-by-step guidance | FRONTEND |
| AYU-REG-001-05 | Write tests asserting service catalogue payload completeness | TESTING |

**Acceptance Criteria:**
* All 6 services browsable on public site with accurate statutory guidelines and turnaround estimates
* API delivers strongly-typed service entities

**Deliverables:**
* Regulatory services in apps/api/src/modules/regulatory/

---
### AYU-REG-002 – Dynamic Fee Estimator & Cost Calculation Engine

**Description:** Implement the dynamic fee estimator replicating the exact pricing formula from the prototype.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-002-01 | Codify fee formula: Total = Service Base Fee + (Number of Formulations * Formulation Fee) + Govt Statutory Fee | BACKEND |
| AYU-REG-002-02 | Implement POST /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% GST | BACKEND |
| AYU-REG-002-03 | Build interactive FeeEstimatorWidget in apps/web with service dropdown, formulation slider, and live total | FRONTEND |
| AYU-REG-002-04 | Display itemized breakdown (Consultancy Fee, SLA Statutory Application Fee, Inspection Prep, GST) | FRONTEND |
| AYU-REG-002-05 | Connect "Proceed with this Estimate" CTA directly into regulatory application intake flow | FRONTEND |
| AYU-REG-002-06 | Write unit tests verifying calculation accuracy against prototype reference figures | TESTING |

**Acceptance Criteria:**
* Fee calculator math matches prototype outputs exactly
* Itemized statutory vs consultancy fee breakdown clearly visible to clients

**Deliverables:**
* Fee estimator in apps/web/src/features/regulatory/components/FeeEstimator.tsx

---
### AYU-REG-003 – 4-Question Interactive Classification Checker

**Description:** Implement the interactive diagnostic tool guiding users to correct regulatory classification (ASU Drug vs Food/Nutraceutical vs Cosmetic).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-003-01 | Codify the 4 diagnostic questions from the prototype (Ingestion mode, Therapeutic claims, Classical citation, Extract ratio) | BACKEND |
| AYU-REG-003-02 | Implement ClassificationRulesEngine evaluating answers and outputting recommended regulatory route | BACKEND |
| AYU-REG-003-03 | Build interactive ClassificationWizard component in apps/web with step-by-step card choices | FRONTEND |
| AYU-REG-003-04 | Display diagnostic outcome card (e.g. "Prescribed Route: ASU Classical Drug under Rule 158B") with statutory notes | FRONTEND |
| AYU-REG-003-05 | Write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas | TESTING |

**Acceptance Criteria:**
* 4-question wizard accurately classifies Ayurvedic products according to AYUSH and FSSAI statutory definitions
* Outcome card provides direct application CTA with pre-filled classification data

**Deliverables:**
* Classification tool in apps/web/src/features/regulatory/components/ClassificationChecker.tsx

---
### AYU-REG-004 – Regulatory Application Intake & Questionnaire Flow

**Description:** Implement the structured application intake form collecting formulation details, factory premises, and business records.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-001
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-004-01 | Implement ApplicationIntakeDto with serviceCode, businessDetails, formulationList, and contactSignatory | BACKEND |
| AYU-REG-004-02 | Implement POST /api/v1/regulatory/applications generating tracking reference (e.g. AS-REG-2026-0312) | BACKEND |
| AYU-REG-004-03 | Build multi-step application form in apps/web with file upload zone for initial premise documents | FRONTEND |
| AYU-REG-004-04 | Dispatch confirmation email and SMS with application tracking link upon submission | BACKEND |
| AYU-REG-004-05 | Write E2E test verifying application intake and reference code generation | TESTING |

**Acceptance Criteria:**
* Clients can submit detailed regulatory applications with attached premise documents
* Tracking reference generated and delivered via SMS and email

**Deliverables:**
* Intake flow in apps/web/src/features/regulatory/

---
### AYU-REG-005 – 10-Stage Regulatory Case State Machine

**Description:** Implement the centralized state machine governing all 10 lifecycle stages from New Enquiry through Licence Grant.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-004
* AYU-DB-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-005-01 | Codify CaseStatus enum: NEW_ENQUIRY, CLASSIFICATION_REVIEW, DOCUMENTS_PENDING, FILE_AUDIT, QUOTATION_SENT, PAYMENT_PENDING, IN_PROGRESS, SUBMITTED, QUERY_RECEIVED, COMPLETED | BACKEND |
| AYU-REG-005-02 | Implement CaseStateMachine service enforcing legal state transitions and blocking invalid jumps | BACKEND |
| AYU-REG-005-03 | Implement transition hooks updating SLA timers, dispatching notifications, and recording case activities | BACKEND |
| AYU-REG-005-04 | Implement SLA breach calculation engine tracking hours remaining per stage | BACKEND |
| AYU-REG-005-05 | Implement CaseActivity timeline logger capturing all state changes and actor comments | BACKEND |
| AYU-REG-005-06 | Write unit tests asserting state transition constraints and timeline recording | TESTING |

**Acceptance Criteria:**
* Case transitions strictly follow the 10-stage state machine
* Invalid transitions rejected with 400 Bad Request
* SLA timers accurately record duration in each stage

**Deliverables:**
* State machine in apps/api/src/modules/regulatory/case-state-machine.ts

---
### AYU-REG-006 – Consultant Workload Balancing & Assignment Service

**Description:** Implement intelligent consultant assignment routing cases based on state licensing expertise and workload limits (max 25 cases).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-006-01 | Implement ConsultantAssignmentService routing cases by state jurisdiction (e.g. R. Menon for Kerala SLA) | BACKEND |
| AYU-REG-006-02 | Enforce maximum concurrency limit of 25 active cases per consultant | BACKEND |
| AYU-REG-006-03 | Provide admin override endpoint (PATCH /regulatory/cases/:id/reassign) for manual reassignment | BACKEND |
| AYU-REG-006-04 | Dispatch consultant assignment alert via portal notification and email | BACKEND |
| AYU-REG-006-05 | Write tests verifying assignment load balancing across multiple active consultants | TESTING |

**Acceptance Criteria:**
* Cases automatically assigned to qualified consultants under workload threshold
* Admins can reassign cases with full audit trail

**Deliverables:**
* Assignment service in apps/api/src/modules/regulatory/

---
### AYU-REG-007 – Quotation Generation & Milestone Payment Processing

**Description:** Implement formal regulatory quotation generation, client authorization, and milestone fee payments.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-ORD-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-007-01 | Implement consultant quotation creation endpoint with line-item breakdown, GST, and terms | BACKEND |
| AYU-REG-007-02 | Transition case status to QUOTATION_SENT upon quotation dispatch | BACKEND |
| AYU-REG-007-03 | Build quotation review modal in apps/web with "Accept Quotation & Authorise" CTA | FRONTEND |
| AYU-REG-007-04 | Integrate Razorpay payment gateway for milestone fee payment, transitioning case to IN_PROGRESS | BACKEND |
| AYU-REG-007-05 | Generate printable PDF quotation and tax invoice upon payment confirmation | BACKEND |

**Acceptance Criteria:**
* Formal quotation sent to client with transparent fee breakdown
* Client acceptance and payment advances case to IN_PROGRESS automatically

**Deliverables:**
* Quotations module in apps/api/src/modules/regulatory/

---
### AYU-REG-008 – Statutory Dossier Preparation & Review Pipeline

**Description:** Build the collaborative workspace for compiling Form 24D/25D dossiers, facility SOPs, and technical documents.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-008-01 | Implement dossier checklist generator based on service code and state SLA requirements | BACKEND |
| AYU-REG-008-02 | Implement consultant dossier draft editor with rich text notes and document attachments | FRONTEND |
| AYU-REG-008-03 | Provide client document request drawer allowing consultants to request specific missing proofs | FRONTEND |
| AYU-REG-008-04 | Implement official government submission logging (Ack No, submission date, portal receipt) advancing to SUBMITTED | BACKEND |
| AYU-REG-008-05 | Write tests validating dossier completeness check before submission is permitted | TESTING |

**Acceptance Criteria:**
* Consultants can compile complete statutory dossiers with attached verified documents
* Government filing acknowledgment details recorded before advancing to SUBMITTED

**Deliverables:**
* Dossier pipeline in apps/admin/src/features/regulatory/

---
### AYU-REG-009 – Statutory Query Requisition & Resolution Workflow

**Description:** Implement handling of State Licensing Authority queries, defect notices, label amendments, and resubmissions.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-009-01 | Implement consultant query entry form (query text, SLA response deadline, flagged documents) | FRONTEND |
| AYU-REG-009-02 | Transition case to QUERY_RECEIVED and trigger high-priority client alert (SMS, email, portal) | BACKEND |
| AYU-REG-009-03 | Build client query response portal allowing upload of amended labels or additional affidavits | FRONTEND |
| AYU-REG-009-04 | Implement consultant review and submission of response dossier back to statutory authority | BACKEND |
| AYU-REG-009-05 | Write tests verifying query escalation alerts if response is pending at T-48h before deadline | TESTING |

**Acceptance Criteria:**
* Statutory queries tracked with countdown deadlines to prevent application cancellation
* Clients can submit revised documentation directly against the specific query

**Deliverables:**
* Query workflow in apps/admin/src/features/regulatory/ and apps/web/src/features/regulatory/

---
### AYU-REG-010 – Client Regulatory Dashboard & Milestone Tracker UI

**Description:** Build the client-facing tracking dashboard in apps/web displaying live progress across all 10 stages with assigned consultant details.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-010-01 | Implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks | FRONTEND |
| AYU-REG-010-02 | Display assigned consultant card (e.g. Ramesh Menon, Senior Regulatory Specialist, direct messaging button) | FRONTEND |
| AYU-REG-010-03 | Display timeline activity feed with timestamped logs, officer remarks, and document updates | FRONTEND |
| AYU-REG-010-04 | Display pending action banners (e.g. "Action Required: Authority asked for label revision by 21 Oct") | FRONTEND |
| AYU-REG-010-05 | Provide downloadable granted license button upon case reaching COMPLETED stage | FRONTEND |
| AYU-REG-010-06 | Write Playwright test verifying client dashboard rendering across different case stages | TESTING |

**Acceptance Criteria:**
* Client dashboard provides crystal-clear visibility into case status, SLA countdown, and next steps
* Granted licenses downloadable immediately upon completion

**Deliverables:**
* Client dashboard in apps/web/src/features/regulatory/components/CaseDashboard.tsx

---
### AYU-REG-011 – Consultant Case Management Desk UI

**Description:** Build the operational workspace in apps/admin for regulatory consultants to manage caseloads, audit files, and update stages.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-011-01 | Implement consultant caseload dashboard showing active cases, pending audits, and urgent SLA deadlines | FRONTEND |
| AYU-REG-011-02 | Build case detail workspace with client overview, uploaded documents list, and stage transition controls | FRONTEND |
| AYU-REG-011-03 | Implement stage advance modal requiring mandatory justification notes and document verification check | FRONTEND |
| AYU-REG-011-04 | Implement client messaging drawer for direct case inquiries and document requests | FRONTEND |
| AYU-REG-011-05 | Implement granted license upload modal advancing case to COMPLETED and triggering celebration alert | FRONTEND |
| AYU-REG-011-06 | Write Playwright tests verifying consultant stage transitions and document audits | TESTING |

**Acceptance Criteria:**
* Consultants have high-efficiency tools to advance cases, inspect files, and communicate with clients
* Stage transitions enforce mandatory checklist completion

**Deliverables:**
* Consultant desk in apps/admin/src/features/regulatory/

---
### AYU-REG-012 – Regulatory State Machine E2E Testing Suite

**Description:** Write comprehensive automated test suites verifying all 10-stage transitions, fee math, SLA triggers, and query handling.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-005
* AYU-REG-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-012-01 | Write Supertest suite walking a case through all 10 stages from New Enquiry to Completed | TESTING |
| AYU-REG-012-02 | Write test verifying that illegal backward transitions or skipped stages are rejected | TESTING |
| AYU-REG-012-03 | Write test validating fee estimator calculations against all combinations of services and formulation counts | TESTING |
| AYU-REG-012-04 | Write test verifying SLA breach notifications when deadlines are exceeded | TESTING |
| AYU-REG-012-05 | Achieve >90% code coverage across regulatory domain module | TESTING |

**Acceptance Criteria:**
* 100% of state machine transitions tested and verified
* Code coverage exceeds 90% across regulatory services

**Deliverables:**
* Regulatory E2E tests in apps/api/test/regulatory.e2e-spec.ts
