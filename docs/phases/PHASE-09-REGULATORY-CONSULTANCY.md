# PHASE 09 – Regulatory Consultancy Platform

**Phase Number:** 09  
**Status:** BACKLOG  
**Focus Areas:** REGULATORY, CONSULTANCY, WORKFLOW  

---

## 1. Phase Overview & Objectives

This phase delivers key functional capabilities for AyurSetu, establishing parallel execution paths across backend services, frontend applications, API contracts, and quality verification.

---

## 2. Parallel Development Strategy

* **API Contract Alignment:** Backend DTOs and frontend client interfaces are aligned via `@ayursetu/types` and `@ayursetu/validations`.
* **Parallel Workstreams:**
  * **Backend Team:** Delivers controllers, services, Prisma queries, and unit tests.
  * **Frontend Team:** Delivers screens, forms, tables, and mock integration states.
* **Continuous Integration:** Automated Jest tests and Playwright/Supertest integration tests ensure zero regressions upon merge.

---

## 3. Tasks & Subtasks Breakdown

### AYU-REG-001 – Regulatory Service Catalogue & Pricing

**Description:** Implement catalog for regulatory services: Manufacturing License, Loan License, Product Classification, Claims Review, GMP Guidance, Export Documentation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009
* AYU-RBAC-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-001-01 | Implement RegulatoryService CRUD endpoints with base fee, estimated turnaround time | BACKEND |
| AYU-REG-001-02 | Build RegulatoryServicesCatalog page with service cards and detail view in apps/web | FRONTEND |
| AYU-REG-001-03 | Build RegulatoryServiceManagement desk in apps/admin for configuring services | FRONTEND |
| AYU-REG-001-04 | Connect service catalog to API and test live browsing | INTEGRATION |
| AYU-REG-001-05 | Write unit tests for regulatory service catalog APIs | TESTING |


**Acceptance Criteria:**
* All 6 core AYUSH regulatory services listed with clear scope, prerequisites, and fees

**Deliverables:**
* Regulatory services API
* Public service catalog UI
* Admin service management desk

---
### AYU-REG-002 – Dynamic Service Form & Requirement Configuration

**Description:** Implement dynamic form schema configuration allowing administrators to define service-specific questionnaires and required upload checklists.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-002-01 | Define JSONSchema-based dynamic form definition model in database | BACKEND |
| AYU-REG-002-02 | Build DynamicFormRenderer component in @ayursetu/ui parsing JSONSchema to react-hook-form | FRONTEND |
| AYU-REG-002-03 | Build SchemaBuilder in apps/admin for editing service requirements | FRONTEND |
| AYU-REG-002-04 | Integrate dynamic renderer with application submission flow | INTEGRATION |
| AYU-REG-002-05 | Write tests validating dynamic form parsing and schema validation | TESTING |


**Acceptance Criteria:**
* Services render customized questionnaires dynamically based on administrative config
* Required fields enforced

**Deliverables:**
* Dynamic schema API
* DynamicFormRenderer component
* Admin SchemaBuilder UI

---
### AYU-REG-003 – Service Application Submission Workflow

**Description:** Implement multi-step application filing workflow for clients applying for regulatory licenses or consultation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-002
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-003-01 | Define CreateServiceApplicationDto capturing answers and document references | BACKEND |
| AYU-REG-003-02 | Implement ServiceApplicationsService.create generating tracking number (AYU-APP-YYYY-XXXX) | BACKEND |
| AYU-REG-003-03 | Build ApplicationWizard in apps/web with draft saving and step navigation | FRONTEND |
| AYU-REG-003-04 | Integrate application wizard with API and verify draft saving | INTEGRATION |
| AYU-REG-003-05 | Write tests for application creation and validation enforcement | TESTING |


**Acceptance Criteria:**
* Unique tracking number generated
* Application state transitions from DRAFT to SUBMITTED upon completion

**Deliverables:**
* Service application API
* Application wizard UI
* Application test suite

---
### AYU-REG-004 – AYUSH Product Classification Engine

**Description:** Implement automated and assisted classification engine for determining if a formulation is Classical Ayurvedic, Proprietary, or Food/Cosmetic.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-004-01 | Implement classification algorithm checking ingredients against Ayurvedic Pharmacopoeia of India (API) | BACKEND |
| AYU-REG-004-02 | Implement ClassificationController endpoint (POST /api/v1/regulatory/classify) | BACKEND |
| AYU-REG-004-03 | Build ProductClassificationTool wizard in apps/web with ingredient input and instant recommendations | FRONTEND |
| AYU-REG-004-04 | Connect classification tool to API and display regulatory guidance | INTEGRATION |
| AYU-REG-004-05 | Write tests covering classical vs proprietary classification rules | TESTING |


**Acceptance Criteria:**
* Accurately identifies Classical formulations requiring textual references vs Proprietary requiring clinical safety data

**Deliverables:**
* Classification API engine
* Interactive classification UI
* Algorithm unit tests

---
### AYU-REG-005 – GMP & Compliance Checklist System

**Description:** Implement Schedule T GMP self-assessment checklist and deficiency tracker for manufacturing premises.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-005-01 | Define Schedule T checklist data model (Premises, Machinery, Quality Control, Sanitation) | BACKEND |
| AYU-REG-005-02 | Implement GmpChecklistService calculating compliance readiness score | BACKEND |
| AYU-REG-005-03 | Build GmpAssessmentWizard in apps/web with progress meters and section tabs | FRONTEND |
| AYU-REG-005-04 | Integrate checklist wizard with backend and generate deficiency report | INTEGRATION |
| AYU-REG-005-05 | Write tests for score calculation and report generation | TESTING |


**Acceptance Criteria:**
* Readiness score accurately calculated
* Exportable deficiency summary generated

**Deliverables:**
* GMP checklist API
* Assessment wizard UI
* Calculation test suite

---
### AYU-REG-006 – Regulatory Case Management Lifecycle

**Description:** Implement core case state machine: INTAKE -> QUOTED -> ASSIGNED -> IN_REVIEW -> DEFICIENCY_ISSUED -> RESUBMITTED -> APPROVED -> CLOSED.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-006-01 | Implement CasesService with transition validation and state guards | BACKEND |
| AYU-REG-006-02 | Implement CasesController endpoints (create, findById, updateStatus, getHistory) | BACKEND |
| AYU-REG-006-03 | Build CaseDetailView with interactive state progress stepper in apps/web & apps/admin | FRONTEND |
| AYU-REG-006-04 | Connect case detail view to API and verify real-time status changes | INTEGRATION |
| AYU-REG-006-05 | Write tests verifying illegal state transitions are blocked | TESTING |


**Acceptance Criteria:**
* Every state transition creates immutable history entry
* Illegal transitions throw 400 Bad Request

**Deliverables:**
* Case lifecycle service
* Case detail UI with stepper
* State machine unit tests

---
### AYU-REG-007 – Consultant Assignment & Workload Distribution

**Description:** Implement administrative workflow for assigning regulatory cases to certified consultants based on specialization and capacity.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-006
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-007-01 | Implement CasesService.assignConsultant with capacity checks | BACKEND |
| AYU-REG-007-02 | Build AssignConsultantModal with consultant roster, current active cases, and ratings in apps/admin | FRONTEND |
| AYU-REG-007-03 | Integrate assignment action with API and verify notifications dispatched | INTEGRATION |
| AYU-REG-007-04 | Write tests verifying consultant access rights are granted to assigned case only | TESTING |


**Acceptance Criteria:**
* Consultant assigned receives access to case documents
* Assignment logged in case activity log

**Deliverables:**
* Assignment API endpoint
* Assignment modal UI
* Access grant test suite

---
### AYU-REG-008 – Regulatory Quotations & Fee Estimation Engine

**Description:** Implement quotation generation for custom consultancy cases detailing government statutory fees, professional fees, and GST.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-008-01 | Define Quotation entity and line item pricing breakdown DTOs | BACKEND |
| AYU-REG-008-02 | Implement QuotationsService.create and calculateTotalWithTax | BACKEND |
| AYU-REG-008-03 | Build QuotationBuilderModal in apps/admin for drafting estimates | FRONTEND |
| AYU-REG-008-04 | Build QuotationReviewCard with breakdown in client portal apps/web | FRONTEND |
| AYU-REG-008-05 | Connect quotation creation and client viewing APIs | INTEGRATION |
| AYU-REG-008-06 | Write tests for tax calculations and quote expiration | TESTING |


**Acceptance Criteria:**
* 18% GST calculated accurately on professional fees
* Government statutory fees separated from service charges

**Deliverables:**
* Quotation API service
* Admin QuotationBuilder
* Client Quote card
* Tax tests

---
### AYU-REG-009 – Client Quotation Acceptance & Milestone Payment

**Description:** Implement client acceptance workflow for quotations, digital approval recording, and milestone payment initiation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-009-01 | Implement QuotationsController.acceptQuote and recordClientAcceptance | BACKEND |
| AYU-REG-009-02 | Build AcceptQuoteModal with terms checkbox and digital signature capture in apps/web | FRONTEND |
| AYU-REG-009-03 | Integrate quotation acceptance with payment initiation | INTEGRATION |
| AYU-REG-009-04 | Write tests verifying case status advances to QUOTE_ACCEPTED | TESTING |


**Acceptance Criteria:**
* Acceptance records client IP, timestamp, and signature statement
* Case automatically advances

**Deliverables:**
* Quote acceptance API
* Acceptance modal UI
* Workflow integration tests

---
### AYU-REG-010 – Case Activity Stream, Timeline & Milestone Tracking

**Description:** Implement immutable timeline of case milestones, document uploads, messages, queries, and administrative decisions.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-010-01 | Implement CaseActivitiesService recording activity events automatically | BACKEND |
| AYU-REG-010-02 | Build ActivityTimeline component with icons, timestamps, and author avatars in @ayursetu/ui | FRONTEND |
| AYU-REG-010-03 | Connect timeline to API in client portal and admin case views | INTEGRATION |
| AYU-REG-010-04 | Write tests verifying timeline event generation on all state changes | TESTING |


**Acceptance Criteria:**
* All events rendered in reverse chronological order with formatted timestamps and actor details

**Deliverables:**
* Case activity API
* Timeline UI component
* Activity test suite

---
### AYU-REG-011 – Consultant Case Review Workspace & Defect Tagging

**Description:** Implement specialized workspace for regulatory consultants to review client application answers, inspect documents, and raise defects.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-007
* AYU-REG-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-011-01 | Implement CaseReviewController endpoints (addRemark, flagDeficiency, requestDocument) | BACKEND |
| AYU-REG-011-02 | Build ConsultantWorkspaceLayout with split view (documents left, review panel right) in apps/web | FRONTEND |
| AYU-REG-011-03 | Build DeficiencyTaggingModal allowing specific sections to be flagged | FRONTEND |
| AYU-REG-011-04 | Integrate consultant workspace with API and test query loop | INTEGRATION |
| AYU-REG-011-05 | Write tests verifying client notification on defect issuance | TESTING |


**Acceptance Criteria:**
* Consultant can flag specific document deficiencies
* Client alerted with actionable items

**Deliverables:**
* Consultant review API
* Split-screen workspace UI
* Deficiency modal
* Tests

---
### AYU-REG-012 – Client Regulatory Self-Service Dashboard

**Description:** Build responsive client portal dashboard summarizing active applications, case progress, pending actions, and certificates.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-006
* AYU-REG-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-REG-012-01 | Implement RegulatoryDashboardController returning aggregated statistics | BACKEND |
| AYU-REG-012-02 | Build ClientRegulatoryDashboard in apps/web with stat cards, active cases, and action items | FRONTEND |
| AYU-REG-012-03 | Connect dashboard to API and test live metrics loading | INTEGRATION |
| AYU-REG-012-04 | Write dashboard aggregation tests | TESTING |


**Acceptance Criteria:**
* Displays real-time count of active cases, pending actions, and completed certificates

**Deliverables:**
* Dashboard summary API
* Client regulatory dashboard view
* Test suite

---
