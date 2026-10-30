# AYU-DOC-005 – Deficiency Annotation & Rejection Workflow

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-005`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Deficiency workflow in apps/api/src/modules/documents/  

---

## 1. Executive Summary & Objective

Implement tools for verification officers and consultants to flag specific document deficiencies and notify clients.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DOC-003`
* `AYU-BE-009`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-005-01` | Implement PATCH /documents/:id/flag-deficiency recording deficiency reasons (e.g. "Blurry seal", "Expired validity") | `BACKEND` | Implementation, interface wiring, and validation of implement patch /documents/:id/flag-deficiency recording deficiency reasons (e.g. "blurry seal", "expired validity"). |
| `AYU-DOC-005-02` | Set document status = DEFICIENT and trigger automated email and SMS notification to client | `BACKEND` | Implementation, interface wiring, and validation of set document status = deficient and trigger automated email and sms notification to client. |
| `AYU-DOC-005-03` | Build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo | `FRONTEND` | Implementation, interface wiring, and validation of build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo. |
| `AYU-DOC-005-04` | Implement one-click "Upload Replacement" button linking directly to presigned version uploader | `FRONTEND` | Implementation, interface wiring, and validation of implement one-click "upload replacement" button linking directly to presigned version uploader. |
| `AYU-DOC-005-05` | Write tests validating deficiency notification dispatch and resubmission loop | `TESTING` | Implementation, interface wiring, and validation of write tests validating deficiency notification dispatch and resubmission loop. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-005-01`: Implement PATCH /documents/:id/flag-deficiency recording deficiency reasons (e.g. "Blurry seal", "Expired validity")
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement patch /documents/:id/flag-deficiency recording deficiency reasons (e.g. "blurry seal", "expired validity") within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-005-02`: Set document status = DEFICIENT and trigger automated email and SMS notification to client
- **Area:** `BACKEND`
- **Objective:** Implement and verify set document status = deficient and trigger automated email and sms notification to client within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-005-03`: Build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-005-04`: Implement one-click "Upload Replacement" button linking directly to presigned version uploader
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement one-click "upload replacement" button linking directly to presigned version uploader within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-005-05`: Write tests validating deficiency notification dispatch and resubmission loop
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating deficiency notification dispatch and resubmission loop within the Centralized Document Management domain.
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

- [ ] Deficient documents clearly marked with specific examiner remarks
- [ ] Client can upload revised version directly from the deficiency memo
- [ ] `AYU-DOC-005-01`: Implement PATCH /documents/:id/flag-deficiency recording deficiency reasons (e.g. "Blurry seal", "Expired validity") fully implemented and verified
- [ ] `AYU-DOC-005-02`: Set document status = DEFICIENT and trigger automated email and SMS notification to client fully implemented and verified
- [ ] `AYU-DOC-005-03`: Build deficiency alert card in client vault highlighting flagged documents with red badge and reason memo fully implemented and verified
- [ ] `AYU-DOC-005-04`: Implement one-click "Upload Replacement" button linking directly to presigned version uploader fully implemented and verified
- [ ] `AYU-DOC-005-05`: Write tests validating deficiency notification dispatch and resubmission loop fully implemented and verified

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
