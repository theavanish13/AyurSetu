# PHASE 08 – RBAC & Organization Verification

**Phase Number:** 08  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, TESTING, INTEGRATION  

---

## 1. Phase Overview & Objectives

This phase implements the access control engine and progressive credential verification system established in the prototype. It delivers the 4-level verification progression (Account -> Business -> Documents -> Product), the 5-step seller registration wizard, the admin split-screen verification desk, and public verified seller badging.

---

## 2. Parallel Development Strategy

* **Guard Pipeline First:** Backend NestJS guards (PlatformRolesGuard, OrganizationTenantGuard, PermissionsGuard) are coded and unit-tested.
* **Verification UI Workstream:** Frontend developers build the 5-step seller wizard (apps/web) and split-screen review desk (apps/admin) simultaneously.

---

## 3. Tasks & Subtasks Breakdown

### AYU-VRF-001 – Platform Roles & Permission Guard Pipeline

**Description:** Implement NestJS custom decorators and guards to enforce global platform roles and granular permissions across all controllers.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-008
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-001-01 | Implement @RequirePermissions(...permissions: Permission[]) custom decorator | BACKEND |
| AYU-VRF-001-02 | Implement @RequirePlatformRoles(...roles: PlatformRole[]) custom decorator | BACKEND |
| AYU-VRF-001-03 | Implement PermissionsGuard verifying user permissions from JWT payload with Super Admin bypass | BACKEND |
| AYU-VRF-001-04 | Implement PlatformRolesGuard asserting global administrative capabilities | BACKEND |
| AYU-VRF-001-05 | Write unit tests verifying guard execution and forbidden exception throwing (403 Forbidden) | TESTING |

**Acceptance Criteria:**
* Endpoints protected by decorators reject unauthorized callers with 403 Forbidden
* Super Admin bypass functions accurately across all protected routes

**Deliverables:**
* Guards in apps/api/src/common/guards/

---
### AYU-VRF-002 – Organization Tenant Guard & Context Injection

**Description:** Implement the tenant scoping guard to extract X-Organization-Id header, verify active membership, and inject organization into request.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-001
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-002-01 | Implement OrganizationTenantGuard reading X-Organization-Id header from request | BACKEND |
| AYU-VRF-002-02 | Query organization_members verifying caller holds ACTIVE membership in requested organization | BACKEND |
| AYU-VRF-002-03 | Inject req.organization and req.organizationRole into Express execution context | BACKEND |
| AYU-VRF-002-04 | Reject requests with 403 Forbidden if user is suspended, revoked, or not a member | BACKEND |
| AYU-VRF-002-05 | Write tests asserting that spoofed or cross-tenant organization headers are blocked | TESTING |

**Acceptance Criteria:**
* Valid tenant requests have organization context attached to request object
* Unauthorized cross-tenant header tampering is blocked immediately

**Deliverables:**
* OrganizationTenantGuard in apps/api/src/common/guards/organization-tenant.guard.ts

---
### AYU-VRF-003 – ABAC Resource Ownership Interceptor

**Description:** Implement Attribute-Based Access Control policies asserting resource ownership (organization ID matching or assigned consultant ID).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-003-01 | Implement @CheckOwnership({ resource, entityIdParam }) method decorator | BACKEND |
| AYU-VRF-003-02 | Implement ResourceOwnershipInterceptor resolving target entity from Prisma by ID param | BACKEND |
| AYU-VRF-003-03 | Verify that entity.organizationId matches req.organization.id (or entity.userId matches req.user.sub) | BACKEND |
| AYU-VRF-003-04 | Support regulatory consultant override: allow read/write if req.user.sub === entity.assignedConsultantId | BACKEND |
| AYU-VRF-003-05 | Write tests ensuring users cannot modify other organizations' orders, products, or RFQs | TESTING |

**Acceptance Criteria:**
* Dynamic resource ownership enforced with zero cross-tenant leak
* Regulatory consultants granted scoped access to assigned client cases only

**Deliverables:**
* ResourceOwnershipInterceptor in apps/api/src/common/interceptors/

---
### AYU-VRF-004 – 4-Level Progressive Verification State Engine

**Description:** Implement the progressive verification state machine tracking Level 1 (Account), Level 2 (Business Entity), Level 3 (License & GMP), and Level 4 (Product).

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007
* AYU-VRF-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-004-01 | Define VerificationLevel enum (LEVEL_1_ACCOUNT, LEVEL_2_BUSINESS, LEVEL_3_DOCUMENTS, LEVEL_4_PRODUCT) | BACKEND |
| AYU-VRF-004-02 | Implement VerificationService.evaluateProgression evaluating document audit outcomes | BACKEND |
| AYU-VRF-004-03 | Transition organization to Level 2 upon valid PAN, GSTIN, and business constitution submission | BACKEND |
| AYU-VRF-004-04 | Transition organization to Level 3 upon verified Form 25D/GMP approval, granting Verified Badge | BACKEND |
| AYU-VRF-004-05 | Transition organization to Level 4 upon individual product formulation and label clearance | BACKEND |
| AYU-VRF-004-06 | Write unit tests verifying linear level progression and prerequisite validation | TESTING |

**Acceptance Criteria:**
* Verification levels advance sequentially upon administrative approval
* Verified badge granted automatically upon Level 3 completion

**Deliverables:**
* Verification state engine in apps/api/src/modules/verification/

---
### AYU-VRF-005 – 5-Step Seller Registration Wizard UI

**Description:** Build the 5-step seller registration wizard in apps/web establishing Account Setup, Business Info, Facility & Licences, Document Vault, and Review.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-009
* AYU-VRF-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-005-01 | Implement Step 1: Account Setup (Role selection: Manufacturer, Brand Owner, Distributor; credentials) | FRONTEND |
| AYU-VRF-005-02 | Implement Step 2: Business Info (Legal entity name, constitution, PAN, GSTIN, registered office) | FRONTEND |
| AYU-VRF-005-03 | Implement Step 3: Facility & Licences (Premises address, licence type, issuing authority, GMP checklist) | FRONTEND |
| AYU-VRF-005-04 | Implement Step 4: Document Vault (Drag-and-drop uploads for PAN, Address Proof, Form 25D, GMP) | FRONTEND |
| AYU-VRF-005-05 | Implement Step 5: Review & Submission (Data summary, Seller Agreement acceptance, tracking code generation) | FRONTEND |
| AYU-VRF-005-06 | Write Playwright tests verifying wizard step transitions, validation, and submission confirmation | TESTING |

**Acceptance Criteria:**
* 5-step wizard operates with persistent state, progress indicator, and validation at each step
* Successful submission displays tracking reference (e.g. AS-MFR-2026-0148)

**Deliverables:**
* Seller wizard in apps/web/src/features/onboarding/

---
### AYU-VRF-006 – Admin Split-Screen Verification Desk UI

**Description:** Build the split-screen verification review desk in apps/admin for side-by-side Form 25D license and GMP certificate inspection.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002
* AYU-VRF-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-006-01 | Implement verification queue table with status filters (PENDING, APPROVED, DEFICIENT), SLA sort, and search | FRONTEND |
| AYU-VRF-006-02 | Implement split-screen review desk layout: left pane metadata & checklist; right pane interactive PDF viewer | FRONTEND |
| AYU-VRF-006-03 | Implement approval modal granting Level 3 status and Verified Badge with immutable audit logging | FRONTEND |
| AYU-VRF-006-04 | Implement deficiency rejection modal allowing selection of specific defective documents and reason memos | FRONTEND |
| AYU-VRF-006-05 | Write Playwright test verifying approval and deficiency workflows in Admin console | TESTING |

**Acceptance Criteria:**
* Verification officers can audit submitted documents side-by-side with statutory checklist
* Approvals grant Verified Badge; rejections trigger deficiency notification to seller

**Deliverables:**
* Verification desk in apps/admin/src/features/verifications/

---
### AYU-VRF-007 – Public Verified Seller Badge Engine & Expiry Revocation

**Description:** Implement badging display on product cards and automated background cron revoking badges upon license expiration.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-004
* AYU-BE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-007-01 | Implement VerifiedSellerBadge component in packages/ui rendering verified icon, level tooltip, and audit date | FRONTEND |
| AYU-VRF-007-02 | Include verifiedSeller boolean and verifiedLevel in product catalogue API query payloads | BACKEND |
| AYU-VRF-007-03 | Implement daily BullMQ cron scanning license expiry dates in organizations table | BACKEND |
| AYU-VRF-007-04 | Trigger T-30, T-15, and T-7 day warning notifications to seller when license expiry approaches | BACKEND |
| AYU-VRF-007-05 | Automatically revoke badge and suspend products on day of expiry (T-0) if renewal is unverified | BACKEND |

**Acceptance Criteria:**
* Verified badges display on all approved seller listings
* Expired licenses trigger automated badge revocation and product delisting

**Deliverables:**
* Badge engine in apps/api/src/modules/verification/

---
### AYU-VRF-008 – Verification & RBAC E2E Testing Suite

**Description:** Write end-to-end integration test suites verifying RBAC permissions, progressive verification progression, and tenant security.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-001
* AYU-VRF-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-VRF-008-01 | Write test verifying that unverified sellers cannot list products or access wholesale quotes | TESTING |
| AYU-VRF-008-02 | Write test verifying Level 1 to 4 sequential progression under admin officer approval | TESTING |
| AYU-VRF-008-03 | Write test verifying that license expiration cron drops verification level and revokes badge | TESTING |
| AYU-VRF-008-04 | Write test verifying that non-admin callers cannot approve verification submissions (403 Forbidden) | TESTING |
| AYU-VRF-008-05 | Achieve >90% code coverage across verification module | TESTING |

**Acceptance Criteria:**
* Full verification test suite passes
* Code coverage exceeds 90% across verification engine

**Deliverables:**
* Verification tests in apps/api/test/verification.e2e-spec.ts
