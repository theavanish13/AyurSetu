# PHASE 15 – Admin Operations & Platform Management

**Phase Number:** 15  
**Status:** BACKLOG  
**Focus Areas:** ADMIN, OPERATIONS, GOVERNANCE  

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

### AYU-ADM-001 – Executive Analytics & Operational Metrics Dashboard

**Description:** Build executive administrative dashboard in apps/admin aggregating platform GMV, active users, pending verifications, and regulatory cases.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002
* AYU-ORD-001
* AYU-REG-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-001-01 | Implement AdminDashboardService aggregating platform KPIs with time-series queries | BACKEND |
| AYU-ADM-001-02 | Build MetricStatCards (GMV, Active Sellers, Pending Audits, Active Cases) in apps/admin | FRONTEND |
| AYU-ADM-001-03 | Build SalesAndCaseTrendsChart with date-range filters | FRONTEND |
| AYU-ADM-001-04 | Connect dashboard widgets to API and verify responsive grid layout | INTEGRATION |
| AYU-ADM-001-05 | Write tests for dashboard metric calculation queries | TESTING |


**Acceptance Criteria:**
* Dashboard displays real-time operational metrics
* Date range selector updates charts seamlessly

**Deliverables:**
* Admin analytics API
* Metric cards and trend charts in apps/admin
* Tests

---
### AYU-ADM-002 – Comprehensive User Management Console

**Description:** Build user administration desk in apps/admin for listing, filtering, inspecting user profiles, assigning platform roles, and suspending accounts.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-001
* AYU-AUTH-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-002-01 | Implement AdminUsersController endpoints (listUsers, getUserDetails, updateRole, suspendUser) | BACKEND |
| AYU-ADM-002-02 | Build UsersDataTable with role filters, status toggles, and search bar in apps/admin | FRONTEND |
| AYU-ADM-002-03 | Build UserProfileDetailDrawer with login history and assigned permissions | FRONTEND |
| AYU-ADM-002-04 | Connect user management console to API and test account suspension | INTEGRATION |
| AYU-ADM-002-05 | Write tests verifying super admin cannot be suspended or demoted | TESTING |


**Acceptance Criteria:**
* Admins can search users by email, phone, or name
* Suspended users are blocked on next request

**Deliverables:**
* User administration API
* Users table & profile drawer in apps/admin
* Safety test suite

---
### AYU-ADM-003 – Organization & Tenant Governance Console

**Description:** Build organization management desk in apps/admin for inspecting tenant profiles, members, linked licenses, and audit trails.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-003-01 | Implement AdminOrganizationsController endpoints (listOrgs, getOrgDetails, updateOrgStatus) | BACKEND |
| AYU-ADM-003-02 | Build OrganizationsDataTable with tenant type and status filters in apps/admin | FRONTEND |
| AYU-ADM-003-03 | Build OrganizationGovernanceView displaying linked products, cases, and staff | FRONTEND |
| AYU-ADM-003-04 | Connect governance views to API and test tenant suspension | INTEGRATION |
| AYU-ADM-003-05 | Write unit tests for organization status modification and member lockouts | TESTING |


**Acceptance Criteria:**
* Displays complete organization profile with verification status
* Suspension revokes member access

**Deliverables:**
* Tenant governance API
* Organizations console in apps/admin
* Tests

---
### AYU-ADM-004 – Manufacturer & Distributor Verification Review Desk

**Description:** Integrate verification review desk in apps/admin for verification officers to vet licenses, GMP certificates, and issue badges.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-004-01 | Build VerificationQueueDesk with pending count badges and SLA priority sort in apps/admin | FRONTEND |
| AYU-ADM-004-02 | Build VerificationInspectionModal with document side-by-side view and approval buttons | FRONTEND |
| AYU-ADM-004-03 | Connect desk to verification APIs and test audit log generation | INTEGRATION |
| AYU-ADM-004-04 | Write integration tests verifying review action transitions organization status | TESTING |


**Acceptance Criteria:**
* Verification officers can inspect and approve/reject submissions with one click
* Logged in audit trail

**Deliverables:**
* Verification queue desk UI
* Document inspection modal
* Audit tests

---
### AYU-ADM-005 – Product Moderation & Compliance Approval Desk

**Description:** Integrate catalog moderation desk in apps/admin for vetting product ingredients, claims, and packaging artwork before publishing.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-005-01 | Build ProductModerationQueue with category filters and Schedule E1 flags in apps/admin | FRONTEND |
| AYU-ADM-005-02 | Build ProductInspectionDrawer displaying formulation attributes and label artworks | FRONTEND |
| AYU-ADM-005-03 | Connect moderation desk to API and verify status updates | INTEGRATION |
| AYU-ADM-005-04 | Write tests verifying approved products appear in marketplace search index | TESTING |


**Acceptance Criteria:**
* Flagged Schedule E1 products highlighted in queue
* Moderators can reject with specific reason tags

**Deliverables:**
* Moderation queue UI
* Product inspection drawer
* Moderation integration tests

---
### AYU-ADM-006 – Regulatory Service & Case Administration Desk

**Description:** Build regulatory administration desk in apps/admin for managing cases, monitoring consultant workloads, and issuing quotations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-REG-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-006-01 | Build CaseOversightDataTable with case status filters, client name, and assigned consultant in apps/admin | FRONTEND |
| AYU-ADM-006-02 | Build AdminCaseActionModal allowing status overrides and administrative remarks | FRONTEND |
| AYU-ADM-006-03 | Connect case administration desk to API and verify case list loading | INTEGRATION |
| AYU-ADM-006-04 | Write tests for administrative case reassignment | TESTING |


**Acceptance Criteria:**
* Admins can view and reassign any regulatory case across the platform
* All overrides logged

**Deliverables:**
* Case administration desk UI
* Admin case action modal
* Tests

---
### AYU-ADM-007 – Consultant Roster & Workload Reallocation Desk

**Description:** Build consultant directory in apps/admin detailing active case counts, specialties (Licensing, GMP, Export), and satisfaction ratings.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-007-01 | Build ConsultantRosterTable with active caseload indicators in apps/admin | FRONTEND |
| AYU-ADM-007-02 | Build WorkloadReallocationModal for transferring stalled cases to another consultant | FRONTEND |
| AYU-ADM-007-03 | Connect roster to API and test case transfers | INTEGRATION |
| AYU-ADM-007-04 | Write tests verifying transferred consultant loses access while new consultant gains access | TESTING |


**Acceptance Criteria:**
* Caseload indicator prevents assigning cases to overloaded consultants
* Transfers update access controls

**Deliverables:**
* Consultant roster UI
* Workload reallocation modal
* Access control transfer tests

---
### AYU-ADM-008 – Platform Order & Transaction Oversight Desk

**Description:** Build order oversight desk in apps/admin for inspecting orders, payment transactions, delivery status, and managing refunds.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-002
* AYU-ORD-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-008-01 | Build OrderOversightDataTable with status filters, buyer, seller, and date filters in apps/admin | FRONTEND |
| AYU-ADM-008-02 | Build OrderInspectionDrawer with payment transaction details and tracking info | FRONTEND |
| AYU-ADM-008-03 | Connect order desk to API and verify refund initiation action | INTEGRATION |
| AYU-ADM-008-04 | Write tests verifying admin order status modification and refund logging | TESTING |


**Acceptance Criteria:**
* Admins can inspect full financial ledger for any order
* Refunds can be initiated with reason tracking

**Deliverables:**
* Order oversight desk UI
* Order inspection drawer
* Refund audit tests

---
### AYU-ADM-009 – Platform CMS & Content Publishing Console

**Description:** Implement content management desk in apps/admin for publishing regulatory guide articles, blog posts, and FAQs.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-009-01 | Implement CmsArticlesController and Service CRUD endpoints | BACKEND |
| AYU-ADM-009-02 | Build CmsEditorPage with Markdown/rich-text editor, category selector, and SEO fields in apps/admin | FRONTEND |
| AYU-ADM-009-03 | Build RegulatoryGuidesPage rendering published articles in apps/web | FRONTEND |
| AYU-ADM-009-04 | Integrate CMS editor with API and verify public rendering | INTEGRATION |
| AYU-ADM-009-05 | Write tests verifying draft articles are hidden from public view | TESTING |


**Acceptance Criteria:**
* Admins can publish and unpublish knowledge base articles
* Public guides render formatted markdown cleanly

**Deliverables:**
* CMS API module
* CMS editor in apps/admin
* Public knowledge base in apps/web
* Tests

---
### AYU-ADM-010 – Customer Support Helpdesk & Ticket Management

**Description:** Implement internal customer support ticket system for handling client inquiries, dispute resolution, and regulatory questions.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-010-01 | Implement SupportTicketsController and Service (createTicket, reply, updateStatus) | BACKEND |
| AYU-ADM-010-02 | Build SupportTicketDesk in apps/admin with priority sorting and assignment dropdown | FRONTEND |
| AYU-ADM-010-03 | Build CustomerSupportModal in apps/web allowing users to file tickets | FRONTEND |
| AYU-ADM-010-04 | Connect support workflows to API and verify status changes | INTEGRATION |
| AYU-ADM-010-05 | Write tests for ticket creation, message threading, and resolution | TESTING |


**Acceptance Criteria:**
* Tickets support internal notes vs customer replies
* Resolution records closing reason

**Deliverables:**
* Support tickets API
* Admin support desk UI
* Customer ticket modal
* Tests

---
### AYU-ADM-011 – Centralized Audit Log & Activity Trail Viewer

**Description:** Build centralized audit log viewer in apps/admin for security officers to inspect all sensitive system actions and data diffs.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-007
* AYU-ADM-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-011-01 | Implement AuditLogsController endpoint (GET /api/v1/admin/audit-logs) with multi-filter support | BACKEND |
| AYU-ADM-011-02 | Build AuditLogViewerTable with action badges, actor IP, and timestamp in apps/admin | FRONTEND |
| AYU-ADM-011-03 | Build DiffModal rendering JSONB changes diff (before vs after values) | FRONTEND |
| AYU-ADM-011-04 | Connect audit viewer to API and verify export to CSV | INTEGRATION |
| AYU-ADM-011-05 | Write tests verifying audit log records are strictly read-only and immutable | TESTING |


**Acceptance Criteria:**
* Audit logs capture actor, IP, timestamp, action, and JSON diff
* No edit/delete operations permitted

**Deliverables:**
* Audit log API
* Audit log viewer in apps/admin
* DiffModal component
* Immutability tests

---
### AYU-ADM-012 – System Configuration & Feature Flag Management

**Description:** Implement administrative configuration manager for toggling features (B2B RFQ, social login) and updating platform commission fees.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ADM-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ADM-012-01 | Implement SystemConfigController and Service with caching | BACKEND |
| AYU-ADM-012-02 | Build PlatformSettingsPage in apps/admin with toggles and fee inputs | FRONTEND |
| AYU-ADM-012-03 | Connect settings page to API and test live configuration reloads | INTEGRATION |
| AYU-ADM-012-04 | Write tests verifying config changes are audit logged and cached properly | TESTING |


**Acceptance Criteria:**
* Feature flags update immediately without redeploying code
* Changes require SUPER_ADMIN role

**Deliverables:**
* Config API service
* Settings page in apps/admin
* Feature flag tests

---
