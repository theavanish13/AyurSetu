# AYU-DOC-006 – Client Document Vault UI

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Vault UI in apps/web/src/features/vault/  

---

## 1. Executive Summary & Objective

Build the client-facing Document Vault in apps/web organizing all uploaded licenses, proofs, and certificates with status chips.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-001`
* `AYU-DOC-002`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-006-01` | Implement DocumentVaultPage in apps/web displaying category tabs (Licenses, Identity, Facility, Reports) | `FRONTEND` | Implementation, interface wiring, and validation of implement documentvaultpage in apps/web displaying category tabs (licenses, identity, facility, reports). |
| `AYU-DOC-006-02` | Implement DocumentGridCard showing title, version pill (v2), file size, upload date, and status chip | `FRONTEND` | Implementation, interface wiring, and validation of implement documentgridcard showing title, version pill (v2), file size, upload date, and status chip. |
| `AYU-DOC-006-03` | Implement drag-and-drop UploadModal with presigned URL progress bar | `FRONTEND` | Implementation, interface wiring, and validation of implement drag-and-drop uploadmodal with presigned url progress bar. |
| `AYU-DOC-006-04` | Connect document click to in-browser PdfViewer modal | `FRONTEND` | Implementation, interface wiring, and validation of connect document click to in-browser pdfviewer modal. |
| `AYU-DOC-006-05` | Write Playwright tests verifying document upload, list rendering, and preview modal | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying document upload, list rendering, and preview modal. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-006-01`: Implement DocumentVaultPage in apps/web displaying category tabs (Licenses, Identity, Facility, Reports)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement documentvaultpage in apps/web displaying category tabs (licenses, identity, facility, reports) within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-006-02`: Implement DocumentGridCard showing title, version pill (v2), file size, upload date, and status chip
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement documentgridcard showing title, version pill (v2), file size, upload date, and status chip within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-006-03`: Implement drag-and-drop UploadModal with presigned URL progress bar
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement drag-and-drop uploadmodal with presigned url progress bar within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-006-04`: Connect document click to in-browser PdfViewer modal
- **Area:** `FRONTEND`
- **Objective:** Implement and verify connect document click to in-browser pdfviewer modal within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-006-05`: Write Playwright tests verifying document upload, list rendering, and preview modal
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying document upload, list rendering, and preview modal within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/vault/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Clients have a centralized, organized vault for all regulatory documentation
- [ ] Uploads, status badges, and PDF previews operate seamlessly
- [ ] `AYU-DOC-006-01`: Implement DocumentVaultPage in apps/web displaying category tabs (Licenses, Identity, Facility, Reports) fully implemented and verified
- [ ] `AYU-DOC-006-02`: Implement DocumentGridCard showing title, version pill (v2), file size, upload date, and status chip fully implemented and verified
- [ ] `AYU-DOC-006-03`: Implement drag-and-drop UploadModal with presigned URL progress bar fully implemented and verified
- [ ] `AYU-DOC-006-04`: Connect document click to in-browser PdfViewer modal fully implemented and verified
- [ ] `AYU-DOC-006-05`: Write Playwright tests verifying document upload, list rendering, and preview modal fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=apps/api
npm run typecheck
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage.
3. Verify that all file touchpoints exist and conform to repository standards.
