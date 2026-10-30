# PHASE 02 – User Roles, Permissions & User Journeys

**Phase Number:** 02  
**Status:** COMPLETED  
**Focus Areas:** DOCUMENTATION, ARCHITECTURE  

---

## 1. Phase Overview & Objectives

This phase formalizes the entire human and operational layer of AyurSetu. It establishes the complete directory of platform and organization roles, defines the atomic permission registry, models resource ownership and tenant isolation rules, and maps every critical user journey from registration through regulatory licensing, catalog moderation, wholesale RFQ bidding, and retail order tracking.

---

## 2. Parallel Development Strategy

* **Role & Permission Contracts First:** Permission strings, role definitions, and token claims are frozen before backend guards or frontend view gating is implemented.
* **Journey-Driven Implementation:**
  * **Backend Engineers:** Implement authentication strategies, organization context guards, resource ownership checks, and audit logging hooks.
  * **Frontend Engineers:** Implement role-based route middleware, navigation trees, registration wizards, split-screen workspaces, and permission-gated buttons.
* **Contract Integration:** Automated integration test suites verify that permissions and multi-tenant isolation rules hold true across all 20 API domain modules.

---

## 3. Tasks & Subtasks Breakdown

### AYU-ROLE-001 – Stakeholder Identification & User Archetype Personas

**Description:** Document comprehensive profiles, technical proficiencies, motivations, operational constraints, and journeys for all 6 stakeholder groups in the AYUSH ecosystem.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-REQ-001
* AYU-REQ-002
* AYU-REQ-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-001-01 | Profile AYUSH Manufacturer Owners, Production Managers, and QC Officers | DOCUMENTATION |
| AYU-ROLE-001-02 | Profile Ayurvedic Brand Owners & Third-Party Contract Marketers | DOCUMENTATION |
| AYU-ROLE-001-03 | Profile B2B Wholesalers, Distributors, Stockists, and Pharmacy Buyers | DOCUMENTATION |
| AYU-ROLE-001-04 | Profile Retail Consumers, Ayurvedic Vaidyas, and Wellness Practitioners | DOCUMENTATION |
| AYU-ROLE-001-05 | Profile Regulatory Consultants, Legal Advocates, and Pharmacognosy Specialists | DOCUMENTATION |
| AYU-ROLE-001-06 | Profile Platform Super Admins, Verification Officers, and Catalog Moderators | DOCUMENTATION |


**Acceptance Criteria:**
* All 6 stakeholder archetypes detailed with operational context and workflow maps
* Pain points and functional expectations clearly linked to system requirements

**Deliverables:**
* User Personas & Stakeholder Profiles in docs/architecture/user-personas.md

---
### AYU-ROLE-002 – Platform-Level Administrative Roles Definition

**Description:** Specify system-wide administrative roles, operational boundaries, and segregation of duties across the centralized management suite.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-002-01 | Define SUPER_ADMIN root platform powers, tenant recovery, and system config oversight | ARCHITECTURE |
| AYU-ROLE-002-02 | Define ADMIN operations, tenant oversight, user suspension, and dispute resolution | ARCHITECTURE |
| AYU-ROLE-002-03 | Define REGULATORY_ADMIN service catalogue, fee structures, and case governance | ARCHITECTURE |
| AYU-ROLE-002-04 | Define VERIFICATION_OFFICER manufacturer and distributor audit powers | ARCHITECTURE |
| AYU-ROLE-002-05 | Define PRODUCT_MODERATOR catalogue moderation, Schedule E1 check, and label review | ARCHITECTURE |
| AYU-ROLE-002-06 | Define ORDER_MANAGER and SUPPORT_AGENT operational helpdesk permissions | ARCHITECTURE |


**Acceptance Criteria:**
* Platform administrative roles cleanly distinguished from tenant-scoped business roles
* Principle of least privilege and separation of duties strictly codified

**Deliverables:**
* Platform Administrative Roles in docs/architecture/platform-roles.md

---
### AYU-ROLE-003 – Organization-Level Multi-Tenant Roles Definition

**Description:** Specify tenant-scoped roles, ownership models, departmental delegations, and membership hierarchies for external business entities.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-003-01 | Define SELLER_OWNER root tenant permissions (billing, legal agreements, member invites) | ARCHITECTURE |
| AYU-ROLE-003-02 | Define SELLER_STAFF catalog management, inventory update, and dispatch permissions | ARCHITECTURE |
| AYU-ROLE-003-03 | Define DISTRIBUTOR purchasing, wholesale pricing view, RFQ creation, and PO issuance | ARCHITECTURE |
| AYU-ROLE-003-04 | Define CONSULTANT advisory workspace, deficiency tagging, and case filing permissions | ARCHITECTURE |
| AYU-ROLE-003-05 | Define CUSTOMER retail profile, checkout, review submission, and order tracking | ARCHITECTURE |


**Acceptance Criteria:**
* Multi-tenant role boundaries strictly scoped to organization foreign keys
* Hierarchy of permissions within an organization formalized

**Deliverables:**
* Organization Tenant Roles in docs/architecture/organization-roles.md

---
### AYU-ROLE-004 – Atomic Permission Registry Specification

**Description:** Catalog atomic permissions across the entire platform in format <domain>:<resource>:<action> covering Identity, Regulatory, Marketplace, Documents, and Administration.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-002
* AYU-ROLE-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-004-01 | Catalog atomic permissions for Auth & Organization domains (users, tenants, memberships) | ARCHITECTURE |
| AYU-ROLE-004-02 | Catalog atomic permissions for Regulatory & Document domains (cases, services, uploads, reviews) | ARCHITECTURE |
| AYU-ROLE-004-03 | Catalog atomic permissions for Marketplace, Catalog & Inventory (products, variants, stock, cart) | ARCHITECTURE |
| AYU-ROLE-004-04 | Catalog atomic permissions for B2B Wholesale, RFQs, Quotes & Orders (rfq, bids, po, payment) | ARCHITECTURE |
| AYU-ROLE-004-05 | Catalog atomic permissions for Admin Desks, Audit Trail, and System Settings | ARCHITECTURE |


**Acceptance Criteria:**
* All atomic permissions uniquely defined with scope, resource, and action description
* Zero permission naming collisions across domains

**Deliverables:**
* Atomic Permission Registry in docs/architecture/permissions-registry.md

---
### AYU-ROLE-005 – Role-Permission Mapping Matrix & Access Control Policy

**Description:** Map each platform and organization role to its exact set of authorized atomic permissions, establishing the baseline access control matrix.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-005-01 | Construct full tabular matrix mapping platform roles to atomic permissions | ARCHITECTURE |
| AYU-ROLE-005-02 | Construct full tabular matrix mapping organization tenant roles to atomic permissions | ARCHITECTURE |
| AYU-ROLE-005-03 | Review matrix against privilege escalation risks and administrative boundary leaks | ARCHITECTURE |


**Acceptance Criteria:**
* Complete matrix documented with explicit ALLOW/DENY indicators
* Security audit sign-off verified

**Deliverables:**
* Role-Permission Mapping Matrix in docs/architecture/role-permission-matrix.md

---
### AYU-ROLE-006 – Resource Ownership Rules & Tenant Isolation Architecture

**Description:** Formalize data boundary rules determining when a user can read or mutate an entity based on organization membership, role delegations, and cross-tenant sharing.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-003
* AYU-ROLE-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-006-01 | Specify organization data ownership model (organization_id mandatory column scoping) | ARCHITECTURE |
| AYU-ROLE-006-02 | Specify cross-tenant delegation rules (e.g., Consultant assigned to Client Case, Host Manufacturer for Loan License) | ARCHITECTURE |
| AYU-ROLE-006-03 | Specify public vs private data exposure rules (B2C retail price vs gated B2B wholesale pricing) | ARCHITECTURE |
| AYU-ROLE-006-04 | Define policy guard evaluation logic for NestJS ExecutionContext | ARCHITECTURE |


**Acceptance Criteria:**
* Multi-tenant boundary enforcement clearly codified for backend developers
* Cross-tenant sharing policies prevent unauthorized data leakage

**Deliverables:**
* Resource Ownership Guidelines in docs/architecture/resource-ownership.md

---
### AYU-ROLE-007 – User Registration, Verification & Authentication Journeys

**Description:** Map end-to-end user journeys for self-registration, OTP verification, local credentials, social Google OAuth, session refresh, and password recovery.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-001
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-007-01 | Document Retail Customer self-registration and OTP mobile/email verification flow | DOCUMENTATION |
| AYU-ROLE-007-02 | Document Business User (Seller/Distributor) registration with legal entity credentials | DOCUMENTATION |
| AYU-ROLE-007-03 | Document Google OAuth 2.0 PKCE authentication and account linking handshake | DOCUMENTATION |
| AYU-ROLE-007-04 | Document JWT dual-token refresh rotation and session revocation flow | DOCUMENTATION |
| AYU-ROLE-007-05 | Document Password Reset and account recovery workflow | DOCUMENTATION |


**Acceptance Criteria:**
* Complete sequence diagrams and state transitions documented for all auth paths
* Security error scenarios (token replay, invalid signature) addressed

**Deliverables:**
* Authentication User Journeys in docs/architecture/journeys-auth.md

---
### AYU-ROLE-008 – Organization Onboarding Journeys (5-Step Wizard & Verification Levels)

**Description:** Map onboarding journeys for AYUSH Manufacturers, Brand Owners, and Distributors using the 5-step registration wizard and 4-tier verification model from the prototype.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-008-01 | Map Step 1 (Account Setup): Role selection (Manufacturer vs Brand Owner vs Distributor) | DOCUMENTATION |
| AYU-ROLE-008-02 | Map Step 2 (Business Information): Legal business name, business type, PAN, GSTIN, registered address | DOCUMENTATION |
| AYU-ROLE-008-03 | Map Step 3 (Facility & Licences): Facility address, license type (ASU drug, loan, FSSAI, cosmetic), validity | DOCUMENTATION |
| AYU-ROLE-008-04 | Map Step 4 (Document Upload): Drag-and-drop vault for PAN, GSTIN, manufacturing license, GMP certificate | DOCUMENTATION |
| AYU-ROLE-008-05 | Map Step 5 (Review & Submission): Agreement consent, summary review, and generation of AS-MFR-YYYY-XXXX tracking code | DOCUMENTATION |


**Acceptance Criteria:**
* Step-by-step onboarding sequence mapped to prototype wizard architecture
* Distinction between licensed manufacturers and unlicensed loan license seekers defined

**Deliverables:**
* Organization Onboarding Journeys in docs/architecture/journeys-onboarding.md

---
### AYU-ROLE-009 – Credential Verification & Badging Journeys

**Description:** Map administrative verification review desk journeys for auditing manufacturer licenses, GMP certificates, and distributor wholesale drug credentials.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-009-01 | Map Verification Officer inspection desk workflow (document side-by-side view) | DOCUMENTATION |
| AYU-ROLE-009-02 | Map Approval flow: Level 3 status update, certificate generation, and Verified Seller badge display | DOCUMENTATION |
| AYU-ROLE-009-03 | Map Rejection / Deficiency loop: Tagging defect reasons, sending client notifications, and resubmission | DOCUMENTATION |
| AYU-ROLE-009-04 | Map Verification History and audit trail record creation | DOCUMENTATION |


**Acceptance Criteria:**
* Complete verification state transition diagram rendered
* Resubmission loop preserves previous document versions

**Deliverables:**
* Verification Review Journeys in docs/architecture/journeys-verification.md

---
### AYU-ROLE-010 – Regulatory Consultancy & Advisory Journeys (10-Stage Lifecycle)

**Description:** Map end-to-end user journeys for regulatory service browsing, questionnaire filing, classification checking, fee estimation, quotation acceptance, and consultant case collaboration.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-006
* AYU-ROLE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-010-01 | Map Client Journey: Browsing 6 services, running Fee Estimator, using Classification Checker | DOCUMENTATION |
| AYU-ROLE-010-02 | Map Intake Journey: Dynamic questionnaire completion, document checklist upload, reference generation | DOCUMENTATION |
| AYU-ROLE-010-03 | Map Admin / Consultant Journey: Case assignment, quotation preparation (18% GST), scope definition | DOCUMENTATION |
| AYU-ROLE-010-04 | Map Review & Query Journey: Consultant deficiency tagging, client revised upload (v1->v2), query response filing | DOCUMENTATION |
| AYU-ROLE-010-05 | Map Completion Journey: Final license deposit into Document Vault, case closing, client review | DOCUMENTATION |


**Acceptance Criteria:**
* 10-stage case lifecycle mapped with multi-actor swimlane sequence diagrams
* Real-time tracking and notification touchpoints documented

**Deliverables:**
* Regulatory Consultancy Journeys in docs/architecture/journeys-regulatory.md

---
### AYU-ROLE-011 – B2C Retail Discovery, Comparison & Checkout Journeys

**Description:** Map customer retail journeys for browsing 8 categories, using faceted filters, quick view, 3-way product comparison, shopping cart, checkout, and order tracking.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-011-01 | Map Catalog Browsing Journey: Category navigation, faceted filters, and live search auto-suggest | DOCUMENTATION |
| AYU-ROLE-011-02 | Map PDP & Comparison Journey: Multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer | DOCUMENTATION |
| AYU-ROLE-011-03 | Map Cart & Checkout Journey: PIN-code check, coupon application (AYUR10), payment method selection | DOCUMENTATION |
| AYU-ROLE-011-04 | Map Post-Order Journey: 5-step order progress tracking, AWB courier tracking, return/invoice actions | DOCUMENTATION |


**Acceptance Criteria:**
* Customer e-commerce journey mapped from discovery to delivery
* All UI states (empty cart, out-of-stock, invalid pin code) handled

**Deliverables:**
* Marketplace B2C Journeys in docs/architecture/journeys-marketplace.md

---
### AYU-ROLE-012 – B2B Wholesale Catalogue, RFQ & Purchase Order Journeys

**Description:** Map wholesale distributor journeys for accessing bulk price tiers, compiling multi-item quote lists (st.quote), supplier bidding, and converting quotes to POs.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-003
* AYU-ROLE-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-012-01 | Map Wholesale Catalog Browsing Journey: Gated access, MOQ indicators, 5× MOQ price tiers | DOCUMENTATION |
| AYU-ROLE-012-02 | Map RFQ Creation Journey: Multi-item quote list builder, custom formulation batch specs, submission | DOCUMENTATION |
| AYU-ROLE-012-03 | Map Supplier Bidding Journey: Manufacturer RFQ inbox, quotation submission with lead time and validity | DOCUMENTATION |
| AYU-ROLE-012-04 | Map Bid Evaluation & PO Journey: Side-by-side comparison matrix, bid acceptance, PO issuance, milestone tracking | DOCUMENTATION |


**Acceptance Criteria:**
* Complete B2B workflow mapped from wholesale discovery to batch fulfillment
* MOQ and tiered volume discount logic verified

**Deliverables:**
* B2B Wholesale & RFQ Journeys in docs/architecture/journeys-b2b.md

---
### AYU-ROLE-013 – Admin Operations, Product Moderation & Governance Journeys

**Description:** Map internal operational journeys for user governance, catalog moderation, Schedule E1 poison checking, regulatory oversight, and audit logs.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-013-01 | Map Product Moderation Journey: Pre-listing queue, label artwork inspection, Schedule E1 check, approval/rejection | DOCUMENTATION |
| AYU-ROLE-013-02 | Map User & Organization Governance Journey: Role modification, tenant suspension, KYC audit | DOCUMENTATION |
| AYU-ROLE-013-03 | Map Case Oversight Journey: Caseload balancing, consultant reallocation, fee quotation review | DOCUMENTATION |
| AYU-ROLE-013-04 | Map Audit Trail Inspection Journey: Security log filtering, JSONB change diff inspection, export | DOCUMENTATION |


**Acceptance Criteria:**
* Back-office governance workflows mapped with explicit authorization checks
* Immutable audit logging triggered on all sensitive administrative actions

**Deliverables:**
* Admin Operations Journeys in docs/architecture/journeys-admin.md

---
### AYU-ROLE-014 – Edge Cases, Failures, Revocations & Exception Recovery Journeys

**Description:** Map exception handling flows: payment gateway timeouts, inventory race conditions, license expirations during active listings, and consultant reallocations.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-007
* AYU-ROLE-010
* AYU-ROLE-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-014-01 | Map Payment Webhook Failure & Asynchronous Reconciliation Flow | DOCUMENTATION |
| AYU-ROLE-014-02 | Map Manufacturing License Expiration during Active Marketplace Listing (auto-delisting) | DOCUMENTATION |
| AYU-ROLE-014-03 | Map Concurrent Inventory Checkout Race Condition & Stock Reservation Expiry (15m) | DOCUMENTATION |
| AYU-ROLE-014-04 | Map Consultant Inactivity, Caseload Transfer & Emergency Reassignment Workflow | DOCUMENTATION |


**Acceptance Criteria:**
* System recovery procedures and automated alerts documented for all critical failure states
* Data integrity guaranteed under concurrency and timeout faults

**Deliverables:**
* Exception & Failure Recovery Journeys in docs/architecture/journeys-exceptions.md

---
### AYU-ROLE-015 – Access Control Evaluation Engine Design & Token Claim Schema

**Description:** Design the programmatic access control evaluation engine: JWT payload claims, ExecutionContext guard pipeline, and client-side permission evaluation hooks.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-004
* AYU-ROLE-005
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-015-01 | Design JWT Token Payload Schema (sub, email, platformRole, activeOrgId, orgRole, permissions) | ARCHITECTURE |
| AYU-ROLE-015-02 | Design NestJS Guard Execution Pipeline (JwtAuthGuard -> OrganizationTenancyGuard -> PermissionsGuard) | ARCHITECTURE |
| AYU-ROLE-015-03 | Design client-side usePermission hook and <Gatekeeper> wrapper component for @ayursetu/ui | ARCHITECTURE |


**Acceptance Criteria:**
* Programmatic access control engine documented with token claims and guard execution order
* Client-side element gating specified

**Deliverables:**
* Access Control Architecture in docs/architecture/access-control-engine.md

---
### AYU-ROLE-016 – User Journey Verification Runbook & Acceptance Criteria

**Description:** Compile the user journey verification matrix defining testing scenarios, prerequisites, and expected outcomes for QA validation.

**Priority:** MEDIUM

**Status:** COMPLETED

**Dependencies:**
* AYU-ROLE-007
* AYU-ROLE-010
* AYU-ROLE-011
* AYU-ROLE-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-016-01 | Compile end-to-end testing scenarios for all 8 documented user journeys | DOCUMENTATION |
| AYU-ROLE-016-02 | Define automated Cypress / Playwright E2E testing test cases based on journeys | DOCUMENTATION |
| AYU-ROLE-016-03 | Conduct Phase 2 formal architectural review and sign-off | DOCUMENTATION |


**Acceptance Criteria:**
* Every documented user journey mapped to a concrete verifiable end-to-end test script
* Phase 2 architectural sign-off completed

**Deliverables:**
* User Journey Verification Runbook in docs/architecture/journey-verification-runbook.md

---
