# AYU-DOC-002 – S3/R2 Presigned Upload & Download Engine

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Presigned gateway in apps/api/src/modules/documents/storage.service.ts  

---

## 1. Executive Summary & Objective

Implement secure presigned URL generation for direct browser-to-storage uploads and short-lived authorized downloads.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-007`
* `AYU-DOC-001`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-002-01` | Implement POST /documents/presigned-upload validating MIME-type (PDF, PNG, JPG) and max size (10MB) | `BACKEND` | Implementation, interface wiring, and validation of implement post /documents/presigned-upload validating mime-type (pdf, png, jpg) and max size (10mb). |
| `AYU-DOC-002-02` | Generate S3 PutObject presigned URL with unique UUID key and 15-minute expiration | `BACKEND` | Implementation, interface wiring, and validation of generate s3 putobject presigned url with unique uuid key and 15-minute expiration. |
| `AYU-DOC-002-03` | Implement POST /documents/confirm-upload validating uploaded object existence and computing SHA-256 | `BACKEND` | Implementation, interface wiring, and validation of implement post /documents/confirm-upload validating uploaded object existence and computing sha-256. |
| `AYU-DOC-002-04` | Implement GET /documents/:id/presigned-download validating user permissions and generating signed GetObject URL | `BACKEND` | Implementation, interface wiring, and validation of implement get /documents/:id/presigned-download validating user permissions and generating signed getobject url. |
| `AYU-DOC-002-05` | Write integration test asserting presigned URL generation and access restriction | `TESTING` | Implementation, interface wiring, and validation of write integration test asserting presigned url generation and access restriction. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-002-01`: Implement POST /documents/presigned-upload validating MIME-type (PDF, PNG, JPG) and max size (10MB)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /documents/presigned-upload validating mime-type (pdf, png, jpg) and max size (10mb) within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-002-02`: Generate S3 PutObject presigned URL with unique UUID key and 15-minute expiration
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate s3 putobject presigned url with unique uuid key and 15-minute expiration within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-002-03`: Implement POST /documents/confirm-upload validating uploaded object existence and computing SHA-256
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /documents/confirm-upload validating uploaded object existence and computing sha-256 within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-002-04`: Implement GET /documents/:id/presigned-download validating user permissions and generating signed GetObject URL
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /documents/:id/presigned-download validating user permissions and generating signed getobject url within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-002-05`: Write integration test asserting presigned URL generation and access restriction
- **Area:** `TESTING`
- **Objective:** Implement and verify write integration test asserting presigned url generation and access restriction within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/documents/storage.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Zero file data passes through the Node.js API server; direct S3 uploads operate cleanly
- [ ] Download URLs expire strictly after 15 minutes
- [ ] `AYU-DOC-002-01`: Implement POST /documents/presigned-upload validating MIME-type (PDF, PNG, JPG) and max size (10MB) fully implemented and verified
- [ ] `AYU-DOC-002-02`: Generate S3 PutObject presigned URL with unique UUID key and 15-minute expiration fully implemented and verified
- [ ] `AYU-DOC-002-03`: Implement POST /documents/confirm-upload validating uploaded object existence and computing SHA-256 fully implemented and verified
- [ ] `AYU-DOC-002-04`: Implement GET /documents/:id/presigned-download validating user permissions and generating signed GetObject URL fully implemented and verified
- [ ] `AYU-DOC-002-05`: Write integration test asserting presigned URL generation and access restriction fully implemented and verified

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
