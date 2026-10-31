# AYU-FE-005 – Shared UI Package (@ayursetu/ui) Architecture

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-005`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Shared UI package in packages/ui/  

---

## 1. Executive Summary & Objective

Structure the @ayursetu/ui shared package to export reusable layout components, data tables, form controls, and feedback elements to both apps.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-005-01` | Configure package.json exports, TypeScript declarations, and build scripts in packages/ui/ | `FRONTEND` | Implementation, interface wiring, and validation of configure package.json exports, typescript declarations, and build scripts in packages/ui/. |
| `AYU-FE-005-02` | Export DataTable component with sorting, pagination, and multi-filter header integration | `FRONTEND` | Implementation, interface wiring, and validation of export datatable component with sorting, pagination, and multi-filter header integration. |
| `AYU-FE-005-03` | Export FileUploadZone component supporting drag-and-drop, presigned S3 uploads, and progress bars | `FRONTEND` | Implementation, interface wiring, and validation of export fileuploadzone component supporting drag-and-drop, presigned s3 uploads, and progress bars. |
| `AYU-FE-005-04` | Export StatCard component for dashboard KPIs (GMV, Active Cases, SLA timer, Verified Sellers) | `FRONTEND` | Implementation, interface wiring, and validation of export statcard component for dashboard kpis (gmv, active cases, sla timer, verified sellers). |
| `AYU-FE-005-05` | Export <Gatekeeper> authorization component gating rendered children based on user permissions | `FRONTEND` | Implementation, interface wiring, and validation of export <gatekeeper> authorization component gating rendered children based on user permissions. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-005-01`: Configure package.json exports, TypeScript declarations, and build scripts in packages/ui/
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure package.json exports, typescript declarations, and build scripts in packages/ui/ within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-005-02`: Export DataTable component with sorting, pagination, and multi-filter header integration
- **Area:** `FRONTEND`
- **Objective:** Implement and verify export datatable component with sorting, pagination, and multi-filter header integration within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-005-03`: Export FileUploadZone component supporting drag-and-drop, presigned S3 uploads, and progress bars
- **Area:** `FRONTEND`
- **Objective:** Implement and verify export fileuploadzone component supporting drag-and-drop, presigned s3 uploads, and progress bars within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-005-04`: Export StatCard component for dashboard KPIs (GMV, Active Cases, SLA timer, Verified Sellers)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify export statcard component for dashboard kpis (gmv, active cases, sla timer, verified sellers) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-005-05`: Export <Gatekeeper> authorization component gating rendered children based on user permissions
- **Area:** `FRONTEND`
- **Objective:** Implement and verify export <gatekeeper> authorization component gating rendered children based on user permissions within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] @ayursetu/ui consumable by both apps/web and apps/admin with zero bundler friction
- [x] Tree-shaking enabled with minimal bundle size impact
- [x] `AYU-FE-005-01`: Configure package.json exports, TypeScript declarations, and build scripts in packages/ui/ fully implemented and verified
- [x] `AYU-FE-005-02`: Export DataTable component with sorting, pagination, and multi-filter header integration fully implemented and verified
- [x] `AYU-FE-005-03`: Export FileUploadZone component supporting drag-and-drop, presigned S3 uploads, and progress bars fully implemented and verified
- [x] `AYU-FE-005-04`: Export StatCard component for dashboard KPIs (GMV, Active Cases, SLA timer, Verified Sellers) fully implemented and verified
- [x] `AYU-FE-005-05`: Export <Gatekeeper> authorization component gating rendered children based on user permissions fully implemented and verified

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
