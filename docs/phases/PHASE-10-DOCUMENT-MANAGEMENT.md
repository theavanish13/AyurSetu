# PHASE 10 – Centralized Document Management

**Phase Number:** 10  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the secure Document Vault and compliance file management system. It provides presigned S3/R2 direct uploads, cryptographic checksums, document versioning (v1, v2, etc.), in-browser PDF previews, and deficiency annotation workflows.

---

## 2. Parallel Development Strategy

* **Storage Gateways First:** S3 presigned URL generation and document metadata APIs are implemented first.
* **UI Integration:** Client document vault and admin audit desks are built in parallel with mock presigned URLs.

---

## 3. Tasks & Subtasks Breakdown

### AYU-DOC-001 – Document Vault Model & Metadata Schema

**Description:** Implement database models and metadata schemas for categorizing regulatory documents, licenses, lab reports, and address proofs.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-004
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-001-01 | Define DocumentCategory enum (PAN_CARD, ADDRESS_PROOF, FORM_25D, FORM_25E, GMP_CERTIFICATE, COA_REPORT, LABEL_ARTWORK) | BACKEND |
| AYU-DOC-001-02 | Implement DocumentService.createEntry recording organizationId, category, title, and initial status: PENDING | BACKEND |
| AYU-DOC-001-03 | Implement DocumentVersion model tracking versionNumber (v1, v2), S3 storageKey, fileSize, and SHA-256 hash | BACKEND |
| AYU-DOC-001-04 | Implement soft deletion policy ensuring compliance documents are never permanently wiped | BACKEND |
| AYU-DOC-001-05 | Write unit tests verifying document metadata persistence and version incrementing | TESTING |

**Acceptance Criteria:**
* Document entries track complete version history and cryptographic hashes
* Compliance documents protected against accidental deletion

**Deliverables:**
* Document module in apps/api/src/modules/documents/

---
### AYU-DOC-002 – S3/R2 Presigned Upload & Download Engine

**Description:** Implement secure presigned URL generation for direct browser-to-storage uploads and short-lived authorized downloads.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-007
* AYU-DOC-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-002-01 | Implement POST /documents/presigned-upload validating MIME-type (PDF, PNG, JPG) and max size (10MB) | BACKEND |
| AYU-DOC-002-02 | Generate S3 PutObject presigned URL with unique UUID key and 15-minute expiration | BACKEND |
| AYU-DOC-002-03 | Implement POST /documents/confirm-upload validating uploaded object existence and computing SHA-256 | BACKEND |
| AYU-DOC-002-04 | Implement GET /documents/:id/presigned-download validating user permissions and generating signed GetObject URL | BACKEND |
| AYU-DOC-002-05 | Write integration test asserting presigned URL generation and access restriction | TESTING |

**Acceptance Criteria:**
* Zero file data passes through the Node.js API server; direct S3 uploads operate cleanly
* Download URLs expire strictly after 15 minutes

**Deliverables:**
* Presigned gateway in apps/api/src/modules/documents/storage.service.ts

---
### AYU-DOC-003 – Document Versioning & Audit History

**Description:** Implement automatic version management when replacement certificates or revised label artworks are uploaded.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-003-01 | Implement POST /documents/:id/new-version creating v2, v3 records while preserving historical versions | BACKEND |
| AYU-DOC-003-02 | Automatically reset document status to PENDING_AUDIT upon new version submission | BACKEND |
| AYU-DOC-003-03 | Implement GET /documents/:id/versions returning chronological list of all revisions with change notes | BACKEND |
| AYU-DOC-003-04 | Record DocumentAudit entry capturing who accessed, downloaded, or replaced each version | BACKEND |
| AYU-DOC-003-05 | Write unit tests validating version increment logic and audit logging | TESTING |

**Acceptance Criteria:**
* New uploads create clean version increments without overwriting previous files
* Audit logs track every access and modification event

**Deliverables:**
* Versioning service in apps/api/src/modules/documents/

---
### AYU-DOC-004 – In-Browser Secure PDF Previewer

**Description:** Implement an accessible in-browser PDF viewer in @ayursetu/ui with zoom, rotation, page navigation, and download controls.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-004-01 | Integrate react-pdf or PDF.js wrapper in packages/ui/src/components/PdfViewer.tsx | FRONTEND |
| AYU-DOC-004-02 | Implement toolbar controls: Zoom In/Out, Fit to Width, Rotate 90°, Next/Previous Page, Page Indicator | FRONTEND |
| AYU-DOC-004-03 | Implement secure blob URL streaming preventing browser caching of confidential certificates | FRONTEND |
| AYU-DOC-004-04 | Add loading spinner and graceful error fallback if PDF is corrupt or unreadable | FRONTEND |
| AYU-DOC-004-05 | Test PDF rendering across desktop, tablet, and mobile browsers | TESTING |

**Acceptance Criteria:**
* PDFs render crisply inside web and admin applications without requiring external viewer plugins
* Security controls prevent unauthorized local caching

**Deliverables:**
* PDF viewer in packages/ui/src/components/PdfViewer.tsx

---
### AYU-DOC-005 – Deficiency Annotation & Rejection Workflow

**Description:** Implement tools for verification officers and consultants to flag specific document deficiencies and notify clients.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-003
* AYU-BE-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-005-01 | Implement PATCH /documents/:id/flag-deficiency recording deficiency reasons (e.g. "Blurry seal", "Expired validity") | BACKEND |
| AYU-DOC-005-02 | Set document status = DEFICIENT and trigger automated email and SMS notification to client | BACKEND |
| AYU-DOC-005-03 | Build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo | FRONTEND |
| AYU-DOC-005-04 | Implement one-click "Upload Replacement" button linking directly to presigned version uploader | FRONTEND |
| AYU-DOC-005-05 | Write tests validating deficiency notification dispatch and resubmission loop | TESTING |

**Acceptance Criteria:**
* Deficient documents clearly marked with specific examiner remarks
* Client can upload revised version directly from the deficiency memo

**Deliverables:**
* Deficiency workflow in apps/api/src/modules/documents/

---
### AYU-DOC-006 – Client Document Vault UI

**Description:** Build the client-facing Document Vault in apps/web organizing all uploaded licenses, proofs, and certificates with status chips.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-001
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-006-01 | Implement DocumentVaultPage in apps/web displaying category tabs (Licenses, Identity, Facility, Reports) | FRONTEND |
| AYU-DOC-006-02 | Implement DocumentGridCard showing title, version pill (v2), file size, upload date, and status chip | FRONTEND |
| AYU-DOC-006-03 | Implement drag-and-drop UploadModal with presigned URL progress bar | FRONTEND |
| AYU-DOC-006-04 | Connect document click to in-browser PdfViewer modal | FRONTEND |
| AYU-DOC-006-05 | Write Playwright tests verifying document upload, list rendering, and preview modal | TESTING |

**Acceptance Criteria:**
* Clients have a centralized, organized vault for all regulatory documentation
* Uploads, status badges, and PDF previews operate seamlessly

**Deliverables:**
* Vault UI in apps/web/src/features/vault/

---
### AYU-DOC-007 – Admin Document Audit Desk UI

**Description:** Build the administrative document audit workspace in apps/admin for side-by-side verification and statutory checklist validation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002
* AYU-DOC-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-007-01 | Implement DocumentAuditQueue showing pending submissions sorted by priority and submission date | FRONTEND |
| AYU-DOC-007-02 | Build side-by-side inspection workspace (Left: statutory checklist & form metadata; Right: PDF viewer) | FRONTEND |
| AYU-DOC-007-03 | Implement quick-action buttons: "Approve Document", "Flag Deficiency", "Request Clarification" | FRONTEND |
| AYU-DOC-007-04 | Record examiner ID and inspection remarks in immutable document audit log | BACKEND |
| AYU-DOC-007-05 | Write Playwright test verifying document approval and deficiency flows | TESTING |

**Acceptance Criteria:**
* Administrators can audit documents rapidly with side-by-side comparison tools
* Approvals and rejections update document and case statuses in real-time

**Deliverables:**
* Audit desk in apps/admin/src/features/documents/

---
### AYU-DOC-008 – Document Vault Security & Encryption Hardening

**Description:** Implement security hardening: AES-256 server-side encryption, ClamAV virus scanning, and DPDPA compliance.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DOC-008-01 | Configure S3 bucket encryption using AWS KMS (SSE-KMS) or AES-256 (SSE-S3) | DEVOPS |
| AYU-DOC-008-02 | Integrate ClamAV scanning worker scanning newly uploaded files before making them available | BACKEND |
| AYU-DOC-008-03 | Quarantine infected files immediately and alert security administrators | BACKEND |
| AYU-DOC-008-04 | Implement automated document retention policy archiving files after statutory retention periods | BACKEND |
| AYU-DOC-008-05 | Write automated security tests asserting encryption at rest and in transit | TESTING |

**Acceptance Criteria:**
* All uploaded files encrypted at rest using AES-256/KMS
* Malicious files detected and quarantined before inspection

**Deliverables:**
* Security configuration in apps/api/src/modules/documents/security/
