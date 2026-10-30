# AYU-DOC-007 – Admin Document Audit Desk UI

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Audit desk in apps/admin/src/features/documents/  

---

## 1. Executive Summary & Objective

Build the administrative document audit workspace in apps/admin for side-by-side verification and statutory checklist validation.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-002`
* `AYU-DOC-004`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-007-01` | Implement DocumentAuditQueue showing pending submissions sorted by priority and submission date | `FRONTEND` | Implementation, interface wiring, and validation of implement documentauditqueue showing pending submissions sorted by priority and submission date. |
| `AYU-DOC-007-02` | Build side-by-side inspection workspace (Left: statutory checklist & form metadata; Right: PDF viewer) | `FRONTEND` | Implementation, interface wiring, and validation of build side-by-side inspection workspace (left: statutory checklist & form metadata; right: pdf viewer). |
| `AYU-DOC-007-03` | Implement quick-action buttons: "Approve Document", "Flag Deficiency", "Request Clarification" | `FRONTEND` | Implementation, interface wiring, and validation of implement quick-action buttons: "approve document", "flag deficiency", "request clarification". |
| `AYU-DOC-007-04` | Record examiner ID and inspection remarks in immutable document audit log | `BACKEND` | Implementation, interface wiring, and validation of record examiner id and inspection remarks in immutable document audit log. |
| `AYU-DOC-007-05` | Write Playwright test verifying document approval and deficiency flows | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying document approval and deficiency flows. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-007-01`: Implement DocumentAuditQueue showing pending submissions sorted by priority and submission date
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement documentauditqueue showing pending submissions sorted by priority and submission date within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-007-02`: Build side-by-side inspection workspace (Left: statutory checklist & form metadata; Right: PDF viewer)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build side-by-side inspection workspace (left: statutory checklist & form metadata; right: pdf viewer) within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-007-03`: Implement quick-action buttons: "Approve Document", "Flag Deficiency", "Request Clarification"
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement quick-action buttons: "approve document", "flag deficiency", "request clarification" within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-007-04`: Record examiner ID and inspection remarks in immutable document audit log
- **Area:** `BACKEND`
- **Objective:** Implement and verify record examiner id and inspection remarks in immutable document audit log within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-007-05`: Write Playwright test verifying document approval and deficiency flows
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying document approval and deficiency flows within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/documents/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Administrators can audit documents rapidly with side-by-side comparison tools
- [ ] Approvals and rejections update document and case statuses in real-time
- [ ] `AYU-DOC-007-01`: Implement DocumentAuditQueue showing pending submissions sorted by priority and submission date fully implemented and verified
- [ ] `AYU-DOC-007-02`: Build side-by-side inspection workspace (Left: statutory checklist & form metadata; Right: PDF viewer) fully implemented and verified
- [ ] `AYU-DOC-007-03`: Implement quick-action buttons: "Approve Document", "Flag Deficiency", "Request Clarification" fully implemented and verified
- [ ] `AYU-DOC-007-04`: Record examiner ID and inspection remarks in immutable document audit log fully implemented and verified
- [ ] `AYU-DOC-007-05`: Write Playwright test verifying document approval and deficiency flows fully implemented and verified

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
