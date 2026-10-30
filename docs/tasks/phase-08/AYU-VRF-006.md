# AYU-VRF-006 – Admin Split-Screen Verification Desk UI

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Verification desk in apps/admin/src/features/verifications/  

---

## 1. Executive Summary & Objective

Build the split-screen verification review desk in apps/admin for side-by-side Form 25D license and GMP certificate inspection.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-002`
* `AYU-VRF-004`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-006-01` | Implement verification queue table with status filters (PENDING, APPROVED, DEFICIENT), SLA sort, and search | `FRONTEND` | Implementation, interface wiring, and validation of implement verification queue table with status filters (pending, approved, deficient), sla sort, and search. |
| `AYU-VRF-006-02` | Implement split-screen review desk layout: left pane metadata & checklist; right pane interactive PDF viewer | `FRONTEND` | Implementation, interface wiring, and validation of implement split-screen review desk layout: left pane metadata & checklist; right pane interactive pdf viewer. |
| `AYU-VRF-006-03` | Implement approval modal granting Level 3 status and Verified Badge with immutable audit logging | `FRONTEND` | Implementation, interface wiring, and validation of implement approval modal granting level 3 status and verified badge with immutable audit logging. |
| `AYU-VRF-006-04` | Implement deficiency rejection modal allowing selection of specific defective documents and reason memos | `FRONTEND` | Implementation, interface wiring, and validation of implement deficiency rejection modal allowing selection of specific defective documents and reason memos. |
| `AYU-VRF-006-05` | Write Playwright test verifying approval and deficiency workflows in Admin console | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying approval and deficiency workflows in admin console. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-006-01`: Implement verification queue table with status filters (PENDING, APPROVED, DEFICIENT), SLA sort, and search
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement verification queue table with status filters (pending, approved, deficient), sla sort, and search within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-006-02`: Implement split-screen review desk layout: left pane metadata & checklist; right pane interactive PDF viewer
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement split-screen review desk layout: left pane metadata & checklist; right pane interactive pdf viewer within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-006-03`: Implement approval modal granting Level 3 status and Verified Badge with immutable audit logging
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement approval modal granting level 3 status and verified badge with immutable audit logging within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-006-04`: Implement deficiency rejection modal allowing selection of specific defective documents and reason memos
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement deficiency rejection modal allowing selection of specific defective documents and reason memos within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-006-05`: Write Playwright test verifying approval and deficiency workflows in Admin console
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying approval and deficiency workflows in admin console within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/verifications/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Verification officers can audit submitted documents side-by-side with statutory checklist
- [ ] Approvals grant Verified Badge; rejections trigger deficiency notification to seller
- [ ] `AYU-VRF-006-01`: Implement verification queue table with status filters (PENDING, APPROVED, DEFICIENT), SLA sort, and search fully implemented and verified
- [ ] `AYU-VRF-006-02`: Implement split-screen review desk layout: left pane metadata & checklist; right pane interactive PDF viewer fully implemented and verified
- [ ] `AYU-VRF-006-03`: Implement approval modal granting Level 3 status and Verified Badge with immutable audit logging fully implemented and verified
- [ ] `AYU-VRF-006-04`: Implement deficiency rejection modal allowing selection of specific defective documents and reason memos fully implemented and verified
- [ ] `AYU-VRF-006-05`: Write Playwright test verifying approval and deficiency workflows in Admin console fully implemented and verified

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
