# PHASE 02 – User Roles, Permissions & User Journeys

**Phase Number:** 02  
**Status:** BACKLOG  
**Focus Areas:** DOCUMENTATION, ARCHITECTURE  

---

## 1. Phase Overview & Objectives

This phase establishes the foundational specifications, engineering designs, and operational baselines required for the AyurSetu platform. All tasks and subtasks are planned to enable parallel execution across backend, frontend, database, and integration teams.

---

## 2. Parallel Development Strategy

* **Specifications & Contracts First:** Data models, DTOs, and API contracts are finalized before functional components are coded.
* **Independent Workstreams:**
  * **Backend Engineers** implement models, migrations, controllers, services, and tests.
  * **Frontend Engineers** implement layouts, screens, forms, tables, and mock client integrations.
* **Contract Integration:** Once backend endpoints pass integration tests, live API client integration is performed with zero breaking changes.

---

## 3. Tasks & Subtasks Breakdown

### AYU-ROLE-001 – Identify All Platform Users & Archetypes

**Description:** Detail user profiles, technical proficiency, motivations, and operational environments for all platform stakeholders.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REQ-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-001-01 | Profile AYUSH Manufacturer Owners and Regulatory Officers | DOCUMENTATION |
| AYU-ROLE-001-02 | Profile Ayurvedic Brand Owners & Contract Manufacturers | DOCUMENTATION |
| AYU-ROLE-001-03 | Profile B2B Wholesalers, Distributors & Stockists | DOCUMENTATION |
| AYU-ROLE-001-04 | Profile Retail Consumers and Ayurvedic Practitioners | DOCUMENTATION |
| AYU-ROLE-001-05 | Profile AYUSH Regulatory Consultants & Legal Advocates | DOCUMENTATION |
| AYU-ROLE-001-06 | Profile Internal Operations, Verification Officers & Super Admins | DOCUMENTATION |


**Acceptance Criteria:**
* All 6 stakeholder groups comprehensively profiled with user stories
* Contextual constraints documented

**Deliverables:**
* User personas specification in docs/architecture/user-personas.md

---
### AYU-ROLE-002 – Define Platform-Level Administrative Roles

**Description:** Specify system-wide administrative roles, powers, and operational constraints across the central administration layer.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-002-01 | Define SUPER_ADMIN capabilities and system ownership | ARCHITECTURE |
| AYU-ROLE-002-02 | Define ADMIN operations, tenant oversight, and user management | ARCHITECTURE |
| AYU-ROLE-002-03 | Define REGULATORY_ADMIN service catalogue and case governance | ARCHITECTURE |
| AYU-ROLE-002-04 | Define VERIFICATION_OFFICER manufacturer and distributor audit powers | ARCHITECTURE |
| AYU-ROLE-002-05 | Define PRODUCT_MODERATOR catalogue moderation and compliance checks | ARCHITECTURE |
| AYU-ROLE-002-06 | Define ORDER_MANAGER and SUPPORT_AGENT permissions | ARCHITECTURE |


**Acceptance Criteria:**
* Platform roles cleanly distinguished from tenant-scoped roles
* Separation of duties enforced

**Deliverables:**
* Platform roles specification in docs/architecture/platform-roles.md

---
### AYU-ROLE-003 – Define Organization-Level Roles & Tenant Hierarchy

**Description:** Specify multi-tenant organization roles, ownership models, and departmental membership structures for external companies.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-003-01 | Define SELLER_OWNER root tenant permissions | ARCHITECTURE |
| AYU-ROLE-003-02 | Define SELLER_STAFF catalogue and order fulfillment permissions | ARCHITECTURE |
| AYU-ROLE-003-03 | Define DISTRIBUTOR purchasing, RFQ, and inventory permissions | ARCHITECTURE |
| AYU-ROLE-003-04 | Define CONSULTANT case management and client advisory permissions | ARCHITECTURE |
| AYU-ROLE-003-05 | Define CUSTOMER retail profile permissions | ARCHITECTURE |


**Acceptance Criteria:**
* Organization tenant boundaries strictly maintained
* Role hierarchy within an organization formalized

**Deliverables:**
* Tenant roles specification in docs/architecture/organization-roles.md

---
### AYU-ROLE-004 – Define Granular Permission Registry

**Description:** Catalog atomic permissions across the entire platform in format <domain>:<resource>:<action>.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-002
* AYU-ROLE-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-004-01 | Specify permissions for Auth & Organization domains | ARCHITECTURE |
| AYU-ROLE-004-02 | Specify permissions for Regulatory & Document domains | ARCHITECTURE |
| AYU-ROLE-004-03 | Specify permissions for Marketplace, Products & Orders domains | ARCHITECTURE |
| AYU-ROLE-004-04 | Specify permissions for Admin, Audit & Reporting domains | ARCHITECTURE |


**Acceptance Criteria:**
* All atomic permissions documented with scope and description
* Zero permission collisions

**Deliverables:**
* Granular permission registry in docs/architecture/permissions-registry.md

---
### AYU-ROLE-005 – Create Role-Permission Matrix

**Description:** Map each platform and organization role to its exact set of authorized atomic permissions.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-005-01 | Construct full tabular matrix mapping roles to permissions | DOCUMENTATION |
| AYU-ROLE-005-02 | Review matrix for privilege escalation risks or security gaps | DOCUMENTATION |


**Acceptance Criteria:**
* Complete matrix documented in markdown table
* Security sign-off verified

**Deliverables:**
* Role-Permission Matrix in docs/architecture/role-permission-matrix.md

---
### AYU-ROLE-006 – Define Resource Ownership & Tenant Isolation Rules

**Description:** Formalize data boundary rules determining when a user can read or mutate an entity based on organization membership.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-003
* AYU-ROLE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-006-01 | Document organization data ownership model (organization_id column rules) | ARCHITECTURE |
| AYU-ROLE-006-02 | Document cross-tenant interactions (Consultant assigned to Client case) | ARCHITECTURE |
| AYU-ROLE-006-03 | Document public catalog data exposure rules vs private wholesale pricing rules | ARCHITECTURE |


**Acceptance Criteria:**
* Data isolation rules clearly documented for developers
* Cross-tenant authorization patterns formalized

**Deliverables:**
* Resource ownership guidelines in docs/architecture/resource-ownership.md

---
### AYU-ROLE-007 – Document User Registration & Authentication Journeys

**Description:** Map end-to-end user journeys for self-registration, email verification, social OAuth, login, session renewal, and password recovery.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-007-01 | Document buyer/customer self-registration journey | DOCUMENTATION |
| AYU-ROLE-007-02 | Document enterprise organization creator registration journey | DOCUMENTATION |
| AYU-ROLE-007-03 | Document Google OAuth 2.0 flow and existing account linking | DOCUMENTATION |
| AYU-ROLE-007-04 | Document password reset and OTP verification flows | DOCUMENTATION |


**Acceptance Criteria:**
* Step-by-step user interaction sequence diagrams provided
* Edge-cases documented

**Deliverables:**
* Auth User Journeys in docs/architecture/journeys-auth.md

---
### AYU-ROLE-008 – Document Organization Onboarding Journeys

**Description:** Map step-by-step onboarding journeys for AYUSH manufacturers, Ayurvedic brand owners, and wholesale distributors.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-008-01 | Document Manufacturer onboarding: Company registration, AYUSH license details, GMP certification | DOCUMENTATION |
| AYU-ROLE-008-02 | Document Brand Owner onboarding: Trademark, third-party manufacturing contracts | DOCUMENTATION |
| AYU-ROLE-008-03 | Document Distributor onboarding: GSTIN, wholesale drug license, warehouse locations | DOCUMENTATION |


**Acceptance Criteria:**
* All onboarding steps, required documents, and validation states documented
* Sequence flowcharts included

**Deliverables:**
* Organization Onboarding Journeys in docs/architecture/journeys-onboarding.md

---
### AYU-ROLE-009 – Document Verification & Moderation Journeys

**Description:** Map administrative verification journeys for vetting manufacturer licenses, GMP certificates, and distributor credentials.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-009-01 | Document Verification Officer review desk journey | DOCUMENTATION |
| AYU-ROLE-009-02 | Document approval workflow, certificate issuance, and badge assignment | DOCUMENTATION |
| AYU-ROLE-009-03 | Document rejection, defect tagging, and resubmission loops | DOCUMENTATION |


**Acceptance Criteria:**
* Complete verification state machine documented
* Notification triggers specified

**Deliverables:**
* Verification Journeys in docs/architecture/journeys-verification.md

---
### AYU-ROLE-010 – Document Regulatory Consultancy Journeys

**Description:** Map journeys for regulatory service selection, dynamic application filing, quotation negotiation, consultant assignment, and case tracking.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-001
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-010-01 | Document client journey: Service browsing, questionnaire filling, document upload | DOCUMENTATION |
| AYU-ROLE-010-02 | Document admin journey: Quotation generation, fee estimation, consultant matching | DOCUMENTATION |
| AYU-ROLE-010-03 | Document consultant journey: Case intake, document review, query raising, milestone delivery | DOCUMENTATION |
| AYU-ROLE-010-04 | Document client approval, feedback, and case completion sign-off | DOCUMENTATION |


**Acceptance Criteria:**
* End-to-end regulatory consultancy lifecycle mapped with swimlane diagrams
* All actors accounted for

**Deliverables:**
* Regulatory Consultancy Journeys in docs/architecture/journeys-regulatory.md

---
### AYU-ROLE-011 – Document B2C Marketplace Discovery & Checkout Journeys

**Description:** Map retail customer journeys for browsing products, filtering by AYUSH category/dosha, adding to cart, checkout, and order tracking.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-011-01 | Document product search, faceted filter, and product detail viewing journey | DOCUMENTATION |
| AYU-ROLE-011-02 | Document guest and authenticated shopping cart manipulation journey | DOCUMENTATION |
| AYU-ROLE-011-03 | Document checkout, shipping address selection, and payment confirmation journey | DOCUMENTATION |
| AYU-ROLE-011-04 | Document post-order tracking and customer review submission journey | DOCUMENTATION |


**Acceptance Criteria:**
* Customer e-commerce journeys documented with wireframe state flows
* Payment success/failure flows handled

**Deliverables:**
* Marketplace B2C Journeys in docs/architecture/journeys-marketplace.md

---
### AYU-ROLE-012 – Document B2B Wholesale & RFQ Journeys

**Description:** Map wholesale buyer journeys for bulk purchasing, MOQ validation, RFQ generation, supplier bid comparison, and PO issuance.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-008
* AYU-ROLE-011

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-012-01 | Document bulk product discovery with tiered wholesale price charts | DOCUMENTATION |
| AYU-ROLE-012-02 | Document RFQ creation, batch specification, and multi-supplier broadcasting | DOCUMENTATION |
| AYU-ROLE-012-03 | Document supplier bid submission, delivery timeline, and revision negotiations | DOCUMENTATION |
| AYU-ROLE-012-04 | Document quote comparison matrix and Purchase Order generation | DOCUMENTATION |


**Acceptance Criteria:**
* B2B wholesale workflows documented from RFQ to Purchase Order
* Contractual and milestone tracking defined

**Deliverables:**
* B2B & RFQ Journeys in docs/architecture/journeys-b2b.md

---
### AYU-ROLE-013 – Document Admin Operations & Moderation Journeys

**Description:** Map internal operational journeys for user administration, product moderation, regulatory oversight, and financial reporting.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-013-01 | Document product listing review, AYUSH claim verification, and publishing journey | DOCUMENTATION |
| AYU-ROLE-013-02 | Document user suspension, organization audit, and role reassignment journey | DOCUMENTATION |
| AYU-ROLE-013-03 | Document platform financial reconciliation and dispute resolution journey | DOCUMENTATION |


**Acceptance Criteria:**
* Back-office operational workflows documented with approval hierarchies
* Audit logging actions flagged

**Deliverables:**
* Admin Journeys in docs/architecture/journeys-admin.md

---
### AYU-ROLE-014 – Document Edge Cases, Failures & Alternative Scenarios

**Description:** Document exception handling, payment timeout, expired documents, license revocation, and concurrency conflict user journeys.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-007
* AYU-ROLE-010
* AYU-ROLE-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ROLE-014-01 | Document payment failure, webhook drop, and reconciliation flows | DOCUMENTATION |
| AYU-ROLE-014-02 | Document manufacturer license expiry during active product listing | DOCUMENTATION |
| AYU-ROLE-014-03 | Document concurrent inventory checkout and stockout failure scenarios | DOCUMENTATION |
| AYU-ROLE-014-04 | Document consultant reassignment and abandoned case escalation flows | DOCUMENTATION |


**Acceptance Criteria:**
* All critical edge cases documented with expected system recovery behavior
* Error messaging defined

**Deliverables:**
* Exception Journeys in docs/architecture/journeys-exceptions.md

---
