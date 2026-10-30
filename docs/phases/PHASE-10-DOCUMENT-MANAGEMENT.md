# PHASE 10 – Centralized Document Management

**Phase Number:** 10  
**Status:** BACKLOG  
**Focus Areas:** DOCUMENTS, SECURITY, STORAGE  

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

### AYU-DOC-001 – Secure Document Upload Pipeline & Type Validation

**Description:** Implement secure file upload pipeline with MIME type verification (PDF, PNG, JPEG), file size limits (max 10MB), and virus scanning placeholder.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-001-01 | Implement file interceptor validating magic bytes and MIME types | BACKEND |
| AYU-DOC-001-02 | Implement DocumentsController.upload endpoint (POST /api/v1/documents/upload) | BACKEND |
| AYU-DOC-001-03 | Build FileUploadDropzone component with drag-and-drop and progress bar in @ayursetu/ui | FRONTEND |
| AYU-DOC-001-04 | Connect dropzone to API and handle upload errors | INTEGRATION |
| AYU-DOC-001-05 | Write tests rejecting disallowed executable files and oversized payloads | TESTING |


**Acceptance Criteria:**
* Disallowed file extensions (.exe, .sh, .bat) strictly rejected
* Valid files stored with unique hash

**Deliverables:**
* Document upload API
* FileUploadDropzone UI component
* Upload security tests

---
### AYU-DOC-002 – Document Metadata, Tagging & Categorization

**Description:** Implement document metadata classification: DocumentType (AYUSH_LICENSE, GMP_CERTIFICATE, COA, TRADEMARK), tags, and issue/expiry dates.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-002-01 | Define CreateDocumentMetadataDto with category, documentType, expiryDate | BACKEND |
| AYU-DOC-002-02 | Implement DocumentsService.updateMetadata and searchByTags | BACKEND |
| AYU-DOC-002-03 | Build DocumentMetadataForm in apps/web and apps/admin | FRONTEND |
| AYU-DOC-002-04 | Integrate metadata submission with upload workflow | INTEGRATION |
| AYU-DOC-002-05 | Write tests verifying metadata persistence and searchability | TESTING |


**Acceptance Criteria:**
* All uploaded documents tagged with valid DocumentType and organization context

**Deliverables:**
* Metadata API
* Metadata editor form
* Search tests

---
### AYU-DOC-003 – Multi-Tenant Document Ownership & Isolation

**Description:** Enforce strict multi-tenant isolation ensuring organizations can only view and link their own documents.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-002
* AYU-RBAC-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-003-01 | Add organization_id scoping to all document queries in DocumentsService | BACKEND |
| AYU-DOC-003-02 | Implement DocumentAccessPolicy checking explicit sharing (e.g. shared with Consultant for Case) | BACKEND |
| AYU-DOC-003-03 | Write security tests attempting cross-tenant document downloads | TESTING |


**Acceptance Criteria:**
* Accessing another organization document returns 403 Forbidden
* Explicit case sharing verified

**Deliverables:**
* Document security policy
* Tenant isolation test suite

---
### AYU-DOC-004 – Document Access Control & Pre-signed URL Security

**Description:** Implement pre-signed URL generation for secure, time-limited document downloads (15-minute validity).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-004-01 | Implement DocumentsService.getDownloadUrl generating time-limited signed token | BACKEND |
| AYU-DOC-004-02 | Implement DocumentsController.download endpoint (GET /api/v1/documents/:id/download) | BACKEND |
| AYU-DOC-004-03 | Integrate secure download links into document list in apps/web & apps/admin | FRONTEND |
| AYU-DOC-004-04 | Write tests verifying expired download URLs fail | TESTING |


**Acceptance Criteria:**
* Direct storage paths never exposed in client API responses
* Tokens expire after 15 minutes

**Deliverables:**
* Signed URL generator
* Secure download endpoint
* Expiry tests

---
### AYU-DOC-005 – Document Verification & Compliance Review Actions

**Description:** Implement verification actions on documents: mark as VERIFIED, REJECTED, or DEFICIENT with reviewer comments.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-002
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-005-01 | Implement DocumentsController.verify endpoint (PATCH /api/v1/documents/:id/verify) | BACKEND |
| AYU-DOC-005-02 | Build DocumentReviewBadge and ActionDropdown in apps/admin | FRONTEND |
| AYU-DOC-005-03 | Connect review actions to API and record reviewer audit log | INTEGRATION |
| AYU-DOC-005-04 | Write unit tests for document verification state transitions | TESTING |


**Acceptance Criteria:**
* Reviewer identity and timestamp recorded on verification action
* Rejection requires remarks

**Deliverables:**
* Document verification API
* Review UI components
* Test suite

---
### AYU-DOC-006 – Document Versioning & Change Audit Log

**Description:** Implement version control for documents allowing superseded versions to be archived while maintaining historical audit records.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-006-01 | Implement DocumentsService.uploadNewVersion incrementing version number (v1, v2) | BACKEND |
| AYU-DOC-006-02 | Build DocumentVersionHistoryDrawer displaying historical versions and diffs in apps/web | FRONTEND |
| AYU-DOC-006-03 | Connect version history to API and test rollbacks | INTEGRATION |
| AYU-DOC-006-04 | Write tests verifying historical versions remain immutable | TESTING |


**Acceptance Criteria:**
* Uploading new version marks previous version as SUPERSEDED
* History shows who uploaded each version

**Deliverables:**
* Document versioning API
* Version history drawer UI
* Version immutability tests

---
### AYU-DOC-007 – In-App Document Preview & Annotation Viewer

**Description:** Build in-app PDF and image previewer with zoom, page navigation, and consultant highlighting.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-007-01 | Build DocumentViewer modal component using pdf.js / canvas in @ayursetu/ui | FRONTEND |
| AYU-DOC-007-02 | Implement zoom, rotation, and pagination controls | FRONTEND |
| AYU-DOC-007-03 | Integrate viewer into Consultant Workspace and Verification Desk | INTEGRATION |
| AYU-DOC-007-04 | Test PDF rendering across Chrome, Firefox, and Safari | TESTING |


**Acceptance Criteria:**
* PDFs and images render inline without forcing file download
* Controls responsive on all devices

**Deliverables:**
* DocumentViewer component in packages/ui/src/document-viewer/

---
### AYU-DOC-008 – Expiry Tracking, Automated Renewal Alerts & Reminders

**Description:** Implement document expiration tracker calculating days to expiry and generating renewal notifications for licenses and GMP certs.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-008-01 | Implement DocumentsService.findExpiringDocuments (60, 30, 15 days thresholds) | BACKEND |
| AYU-DOC-008-02 | Build ExpiringDocumentsWidget on organization dashboard in apps/web | FRONTEND |
| AYU-DOC-008-03 | Build DocumentRenewalDesk in apps/admin for tracking platform-wide expiring licenses | FRONTEND |
| AYU-DOC-008-04 | Connect renewal widgets to API and verify alert badge rendering | INTEGRATION |
| AYU-DOC-008-05 | Write tests for expiry calculation and threshold filtering | TESTING |


**Acceptance Criteria:**
* Documents expiring within 30 days trigger high-visibility warning badge
* Expired documents flagged as EXPIRED

**Deliverables:**
* Expiry tracking API
* Expiring documents widget
* Admin renewal desk
* Tests

---
