# AYU-DOC-003 – Document Versioning & Audit History

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-003`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Versioning service in apps/api/src/modules/documents/  

---

## 1. Executive Summary & Objective

Implement automatic version management when replacement certificates or revised label artworks are uploaded.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DOC-001`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-003-01` | Implement POST /documents/:id/new-version creating v2, v3 records while preserving historical versions | `BACKEND` | Implementation, interface wiring, and validation of implement post /documents/:id/new-version creating v2, v3 records while preserving historical versions. |
| `AYU-DOC-003-02` | Automatically reset document status to PENDING_AUDIT upon new version submission | `BACKEND` | Implementation, interface wiring, and validation of automatically reset document status to pending_audit upon new version submission. |
| `AYU-DOC-003-03` | Implement GET /documents/:id/versions returning chronological list of all revisions with change notes | `BACKEND` | Implementation, interface wiring, and validation of implement get /documents/:id/versions returning chronological list of all revisions with change notes. |
| `AYU-DOC-003-04` | Record DocumentAudit entry capturing who accessed, downloaded, or replaced each version | `BACKEND` | Implementation, interface wiring, and validation of record documentaudit entry capturing who accessed, downloaded, or replaced each version. |
| `AYU-DOC-003-05` | Write unit tests validating version increment logic and audit logging | `TESTING` | Implementation, interface wiring, and validation of write unit tests validating version increment logic and audit logging. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-003-01`: Implement POST /documents/:id/new-version creating v2, v3 records while preserving historical versions
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /documents/:id/new-version creating v2, v3 records while preserving historical versions within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-003-02`: Automatically reset document status to PENDING_AUDIT upon new version submission
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically reset document status to pending_audit upon new version submission within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-003-03`: Implement GET /documents/:id/versions returning chronological list of all revisions with change notes
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /documents/:id/versions returning chronological list of all revisions with change notes within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-003-04`: Record DocumentAudit entry capturing who accessed, downloaded, or replaced each version
- **Area:** `BACKEND`
- **Objective:** Implement and verify record documentaudit entry capturing who accessed, downloaded, or replaced each version within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-003-05`: Write unit tests validating version increment logic and audit logging
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests validating version increment logic and audit logging within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/documents/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] New uploads create clean version increments without overwriting previous files
- [ ] Audit logs track every access and modification event
- [ ] `AYU-DOC-003-01`: Implement POST /documents/:id/new-version creating v2, v3 records while preserving historical versions fully implemented and verified
- [ ] `AYU-DOC-003-02`: Automatically reset document status to PENDING_AUDIT upon new version submission fully implemented and verified
- [ ] `AYU-DOC-003-03`: Implement GET /documents/:id/versions returning chronological list of all revisions with change notes fully implemented and verified
- [ ] `AYU-DOC-003-04`: Record DocumentAudit entry capturing who accessed, downloaded, or replaced each version fully implemented and verified
- [ ] `AYU-DOC-003-05`: Write unit tests validating version increment logic and audit logging fully implemented and verified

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
