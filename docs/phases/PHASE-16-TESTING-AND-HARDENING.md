# PHASE 16 – Integration, Testing & Technical Hardening

**Phase Number:** 16  
**Status:** BACKLOG  
**Focus Areas:** TESTING, SECURITY, QUALITY  

---

## 1. Phase Overview & Objectives

This phase addresses critical commerce, operational administration, quality verification, and technical readiness required for the AyurSetu platform.

---

## 2. Parallel Development Strategy

* **Full-Stack Execution:** Backend services, database state machines, and frontend admin/web interfaces are constructed in parallel.
* **Continuous Testing:** Every task mandates automated unit, integration, and security test coverage.
* **Release Readiness:** Operations and DevOps tasks ensure that the built platform can be packaged, configured, and deployed cleanly.

---

## 3. Tasks & Subtasks Breakdown

### AYU-TST-001 – Backend Unit & Service Mocking Test Suite

**Description:** Write comprehensive Jest unit tests for all services across the 20 NestJS domain modules using mocked PrismaService.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-REG-006
* AYU-AUTH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-001-01 | Implement mock factory for PrismaService and database models | TESTING |
| AYU-TST-001-02 | Write unit tests for AuthService, UsersService, OrganizationsService (>80% coverage) | TESTING |
| AYU-TST-001-03 | Write unit tests for RegulatoryService, CasesService, QuotationsService (>80% coverage) | TESTING |
| AYU-TST-001-04 | Write unit tests for ProductsService, InventoryService, OrdersService (>80% coverage) | TESTING |
| AYU-TST-001-05 | Execute npm run test and verify 100% pass rate | TESTING |


**Acceptance Criteria:**
* All business services achieve >=80% statement coverage
* Zero test failures across all suites

**Deliverables:**
* Service unit test suites in apps/api/src/modules/*/tests/
* Coverage report

---
### AYU-TST-002 – Controller & API Integration Test Suite

**Description:** Write Supertest integration tests verifying controller endpoints, DTO validation pipes, status codes, and exception filters.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-TST-001
* AYU-API-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-002-01 | Configure Supertest test harness with mocked JWT auth guard | TESTING |
| AYU-TST-002-02 | Write integration tests for Auth and User controllers | TESTING |
| AYU-TST-002-03 | Write integration tests for Regulatory and Case controllers | TESTING |
| AYU-TST-002-04 | Write integration tests for Products, Inventory, and Order controllers | TESTING |


**Acceptance Criteria:**
* Endpoints return expected HTTP status codes and standard JSON envelopes
* Validation rejections tested

**Deliverables:**
* Controller integration tests
* Test report

---
### AYU-TST-003 – Database Migration & Integrity Regression Tests

**Description:** Execute automated migration rollback, forward replay, and foreign key constraint regression tests against PostgreSQL.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-003-01 | Write script testing migration rollback and re-application on clean DB | TESTING |
| AYU-TST-003-02 | Verify foreign key cascade/restrict actions and check constraints | TESTING |
| AYU-TST-003-03 | Verify unique constraint enforcement on duplicate records | TESTING |


**Acceptance Criteria:**
* Migrations apply and roll back cleanly without data loss
* Constraints prevent corrupted data states

**Deliverables:**
* Database integrity test scripts
* Migration test report

---
### AYU-TST-004 – Frontend Unit & Component Test Suite

**Description:** Write React Testing Library component tests for shared UI primitives in @ayursetu/ui and critical form wizards in apps/web & apps/admin.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-010
* AYU-AUTH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-004-01 | Configure Jest / Testing Library environment for Next.js 16 components | TESTING |
| AYU-TST-004-02 | Write component tests for Button, Input, DataTable, and Modal in @ayursetu/ui | TESTING |
| AYU-TST-004-03 | Write form tests for LoginForm, RegistrationForm, and ProductCreationWizard | TESTING |


**Acceptance Criteria:**
* Components render correctly and fire expected callbacks on interaction
* Validation errors assert properly

**Deliverables:**
* Frontend component test suites
* Render verification report

---
### AYU-TST-005 – End-to-End API Integration & Contract Validation

**Description:** Validate end-to-end API contracts between Next.js frontend clients and NestJS backend endpoints using automated contract verification.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-TST-002
* AYU-FE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-005-01 | Test user registration -> login -> token refresh flow end-to-end | INTEGRATION |
| AYU-TST-005-02 | Test regulatory service selection -> application submission -> case tracking flow | INTEGRATION |
| AYU-TST-005-03 | Test product listing -> moderation approval -> marketplace discovery -> checkout flow | INTEGRATION |
| AYU-TST-005-04 | Test RFQ creation -> supplier quotation -> comparison -> PO generation flow | INTEGRATION |


**Acceptance Criteria:**
* All 4 core business flows execute end-to-end without API contract mismatches
* Data integrity preserved

**Deliverables:**
* End-to-end integration test suites
* Contract verification report

---
### AYU-TST-006 – Role-Based Access Control & Security Pentest Suite

**Description:** Execute automated security audit tests verifying that unauthenticated or unauthorized users cannot access restricted resources.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-002
* AYU-RBAC-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-006-01 | Test access to all admin endpoints with Customer and Seller roles (verify 403) | TESTING |
| AYU-TST-006-02 | Test cross-tenant data tampering by swapping X-Organization-Id header | TESTING |
| AYU-TST-006-03 | Audit OWASP Top 10 vulnerabilities (SQLi, IDOR, XSS, CSRF) | TESTING |


**Acceptance Criteria:**
* Zero unauthorized access breaches across all endpoints
* IDOR and tenant leaks strictly impossible

**Deliverables:**
* Security penetration test suite
* Security audit sign-off report

---
### AYU-TST-007 – Webhook Idempotency & Concurrency Stress Testing

**Description:** Execute concurrency stress tests firing concurrent payments, inventory checkout races, and duplicate webhook submissions.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-005
* AYU-ORD-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-007-01 | Write load test script simulating 50 concurrent buyers checking out the last 5 inventory units | TESTING |
| AYU-TST-007-02 | Write test simulating duplicate payment webhooks arriving simultaneously | TESTING |
| AYU-TST-007-03 | Verify database locks and transaction rollback integrity under race conditions | TESTING |


**Acceptance Criteria:**
* Zero overselling occurs (exact stock maintained)
* Duplicate webhooks result in exactly one processed order

**Deliverables:**
* Concurrency stress test scripts
* Stress test report

---
### AYU-TST-008 – Frontend Accessibility (WCAG 2.1 AA) & SEO Audit

**Description:** Run automated accessibility (axe-core / Lighthouse) and SEO audits across all public and admin pages.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-009
* AYU-FE-011

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-008-01 | Run axe-core accessibility scanner on homepage, PDP, cart, and registration views | TESTING |
| AYU-TST-008-02 | Verify color contrast, ARIA landmarks, form labels, and focus indicators | TESTING |
| AYU-TST-008-03 | Run Lighthouse audit verifying SEO and Performance scores > 90 | TESTING |


**Acceptance Criteria:**
* Zero critical or serious WCAG 2.1 AA violations
* Lighthouse SEO score >= 90

**Deliverables:**
* Accessibility audit report
* Lighthouse test report

---
### AYU-TST-009 – Cross-Browser & Mobile Viewport Compatibility Audit

**Description:** Verify visual layout, touch gestures, and interactive components across Chrome, Firefox, Safari, Edge, and iOS/Android viewports.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-TST-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-TST-009-01 | Audit responsive layout on iPhone (390px), Android (360px), iPad (768px), Desktop (1440px) | TESTING |
| AYU-TST-009-02 | Verify touch target sizes (>48px) and scroll behavior on mobile Safari and Chrome | TESTING |
| AYU-TST-009-03 | Document any browser-specific rendering fixes | TESTING |


**Acceptance Criteria:**
* All critical flows usable without horizontal scrolling or broken elements on mobile devices

**Deliverables:**
* Cross-browser compatibility matrix
* Responsive test sign-off

---
