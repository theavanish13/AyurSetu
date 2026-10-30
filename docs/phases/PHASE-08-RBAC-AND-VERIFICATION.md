# PHASE 08 – RBAC & Organization Verification

**Phase Number:** 08  
**Status:** BACKLOG  
**Focus Areas:** RBAC, VERIFICATION, COMPLIANCE  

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

### AYU-RBAC-001 – Granular Permission Registry & Dynamic Evaluation

**Description:** Implement central permission evaluation engine checking user permissions against requested actions with caching.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ROLE-004
* AYU-AUTH-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-001-01 | Define Permission enum and seed all system permissions in database | BACKEND |
| AYU-RBAC-001-02 | Implement PermissionsService resolving user permissions across platform and org roles | BACKEND |
| AYU-RBAC-001-03 | Create usePermission hook in @ayursetu/ui for client-side element gating | FRONTEND |
| AYU-RBAC-001-04 | Write tests verifying permission evaluation for various role combinations | TESTING |


**Acceptance Criteria:**
* Permission checks execute in < 2ms
* Client-side elements hide/disable appropriately when unauthorized

**Deliverables:**
* PermissionsService backend
* usePermission frontend hook
* Permission tests

---
### AYU-RBAC-002 – Authentication & Organization Guards

**Description:** Implement NestJS guards enforcing authentication, role requirements, permission requirements, and organization tenancy.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-001
* AYU-API-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-002-01 | Implement PermissionsGuard reading @RequirePermissions metadata | BACKEND |
| AYU-RBAC-002-02 | Implement OrganizationTenancyGuard validating X-Organization-Id header | BACKEND |
| AYU-RBAC-002-03 | Create Next.js middleware in apps/admin gating admin routes by role | FRONTEND |
| AYU-RBAC-002-04 | Test guard rejection with 401 Unauthorized and 403 Forbidden | TESTING |


**Acceptance Criteria:**
* Endpoints decorated with @RequirePermissions properly enforce rules
* Unauthorized admin route access redirected to login

**Deliverables:**
* NestJS authorization guards
* Next.js auth middleware
* Guard integration tests

---
### AYU-RBAC-003 – Resource Ownership Verification Engine

**Description:** Implement policy engine validating whether the requesting tenant/user owns the resource being manipulated.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-002
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-003-01 | Implement ResourceOwnershipService checking entity organization_id matches request | BACKEND |
| AYU-RBAC-003-02 | Integrate ownership validation into products, cases, orders, and documents modules | BACKEND |
| AYU-RBAC-003-03 | Write security tests verifying cross-tenant modification attempts are rejected | TESTING |


**Acceptance Criteria:**
* Cross-tenant tampering strictly throws 403 Forbidden
* Zero tenant leakage verified

**Deliverables:**
* ResourceOwnershipService
* Security pentest assertions

---
### AYU-RBAC-004 – Manufacturer Onboarding & Verification Submission

**Description:** Implement workflow for AYUSH manufacturers to submit business registration, manufacturing license, and GMP certificates.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007
* AYU-RBAC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-004-01 | Define ManufacturerVerificationDto with license number, state, issue/expiry dates | BACKEND |
| AYU-RBAC-004-02 | Implement ManufacturersService.submitVerification and document linkings | BACKEND |
| AYU-RBAC-004-03 | Build ManufacturerVerificationForm in apps/web with document upload dropzones | FRONTEND |
| AYU-RBAC-004-04 | Connect verification form to API and show pending review status | INTEGRATION |
| AYU-RBAC-004-05 | Write tests for verification submission and status transitions | TESTING |


**Acceptance Criteria:**
* Manufacturer status transitions to PENDING_VERIFICATION upon submission
* Uploaded license documents linked

**Deliverables:**
* Manufacturer verification API
* Verification submission wizard
* Integration tests

---
### AYU-RBAC-005 – Brand Owner Onboarding & Verification Submission

**Description:** Implement onboarding for Ayurvedic brand owners with trademark certificates and loan/third-party manufacturing agreements.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-005-01 | Define BrandOwnerVerificationDto and contract verification logic | BACKEND |
| AYU-RBAC-005-02 | Build BrandOwnerVerificationForm with trademark document uploads | FRONTEND |
| AYU-RBAC-005-03 | Integrate submission workflow and verify state transitions | INTEGRATION |
| AYU-RBAC-005-04 | Write unit tests for brand owner verification logic | TESTING |


**Acceptance Criteria:**
* Brand owner verification captured with trademark details
* Status moves to PENDING_VERIFICATION

**Deliverables:**
* Brand verification API
* Brand verification form
* Tests

---
### AYU-RBAC-006 – Distributor Onboarding & Verification Submission

**Description:** Implement onboarding for wholesale distributors with drug wholesale license, GSTIN, and warehouse documentation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-006-01 | Define DistributorVerificationDto with GSTIN and wholesale license fields | BACKEND |
| AYU-RBAC-006-02 | Build DistributorVerificationForm with warehouse address and license upload | FRONTEND |
| AYU-RBAC-006-03 | Connect distributor onboarding form to API and handle review state | INTEGRATION |
| AYU-RBAC-006-04 | Write distributor verification tests | TESTING |


**Acceptance Criteria:**
* Distributor details validated and stored
* State changes to PENDING_VERIFICATION

**Deliverables:**
* Distributor verification API
* Distributor form UI
* Tests

---
### AYU-RBAC-007 – Admin Verification Review, Approval & Badging Desk

**Description:** Build back-office verification review desk in apps/admin for verification officers to review documents, approve, reject, or request changes.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-004
* AYU-RBAC-005
* AYU-RBAC-006
* AYU-FE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-007-01 | Implement AdminController verification review endpoints (approve, reject, requestChanges) | BACKEND |
| AYU-RBAC-007-02 | Build VerificationDeskDataTable with status filters and pending queue in apps/admin | FRONTEND |
| AYU-RBAC-007-03 | Build VerificationReviewModal with document preview and action buttons | FRONTEND |
| AYU-RBAC-007-04 | Connect verification desk to API and verify status update triggers organization badge | INTEGRATION |
| AYU-RBAC-007-05 | Write tests verifying admin audit log entry is created on approval/rejection | TESTING |


**Acceptance Criteria:**
* Approval assigns VERIFIED status and AYUSH Verified Badge to organization
* Rejection requires mandatory rejection reason notes
* Action logged immutably in AuditLog table

**Deliverables:**
* Admin verification API
* Verification desk UI
* Audit trail verification tests

---
### AYU-RBAC-008 – Document Resubmission & Verification Audit History

**Description:** Implement resubmission workflow allowing organizations to rectify rejected verification documents and view historical review notes.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-RBAC-008-01 | Implement resubmission endpoint creating new verification review cycle | BACKEND |
| AYU-RBAC-008-02 | Build VerificationFeedbackBanner and ResubmissionForm in apps/web | FRONTEND |
| AYU-RBAC-008-03 | Connect resubmission form to API and test review re-queueing | INTEGRATION |
| AYU-RBAC-008-04 | Write tests verifying historical verification attempts are preserved | TESTING |


**Acceptance Criteria:**
* Rejection reasons clearly displayed to user
* Previous submissions archived without data loss

**Deliverables:**
* Resubmission API
* Feedback UI component
* Lifecycle test suite

---
