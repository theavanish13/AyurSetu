# AYU-ARCH-005 – Admin Dashboard (Next.js 16) Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-005`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Admin Architecture Blueprint in docs/architecture/frontend-admin-architecture.md  

---

## 1. Executive Summary & Objective

Design the architecture of the internal operational back-office console using Next.js 16 App Router.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-001`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-005-01` | Design administrative route tree, nested sidebar navigation, and role-based route access | `ARCHITECTURE` | Implementation, interface wiring, and validation of design administrative route tree, nested sidebar navigation, and role-based route access. |
| `AYU-ARCH-005-02` | Design split-screen verification desk layout for Form 25D/GMP side-by-side certificate audits | `ARCHITECTURE` | Implementation, interface wiring, and validation of design split-screen verification desk layout for form 25d/gmp side-by-side certificate audits. |
| `AYU-ARCH-005-03` | Design complex data grid, multi-column sorting, pagination, and persistent filter state management | `ARCHITECTURE` | Implementation, interface wiring, and validation of design complex data grid, multi-column sorting, pagination, and persistent filter state management. |
| `AYU-ARCH-005-04` | Design product moderation desk layout with automated Schedule E1 poison highlighting | `ARCHITECTURE` | Implementation, interface wiring, and validation of design product moderation desk layout with automated schedule e1 poison highlighting. |
| `AYU-ARCH-005-05` | Design regulatory case oversight and consultant workload re-assignment interface | `ARCHITECTURE` | Implementation, interface wiring, and validation of design regulatory case oversight and consultant workload re-assignment interface. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-005-01`: Design administrative route tree, nested sidebar navigation, and role-based route access
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design administrative route tree, nested sidebar navigation, and role-based route access within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-005-02`: Design split-screen verification desk layout for Form 25D/GMP side-by-side certificate audits
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design split-screen verification desk layout for form 25d/gmp side-by-side certificate audits within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-005-03`: Design complex data grid, multi-column sorting, pagination, and persistent filter state management
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design complex data grid, multi-column sorting, pagination, and persistent filter state management within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-005-04`: Design product moderation desk layout with automated Schedule E1 poison highlighting
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design product moderation desk layout with automated schedule e1 poison highlighting within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-005-05`: Design regulatory case oversight and consultant workload re-assignment interface
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design regulatory case oversight and consultant workload re-assignment interface within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `Architecture`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Admin architecture document completed with high-density enterprise dashboard layouts
- [x] Security boundaries, role filtering, and audit trail viewing specified
- [x] `AYU-ARCH-005-01`: Design administrative route tree, nested sidebar navigation, and role-based route access fully implemented and verified
- [x] `AYU-ARCH-005-02`: Design split-screen verification desk layout for Form 25D/GMP side-by-side certificate audits fully implemented and verified
- [x] `AYU-ARCH-005-03`: Design complex data grid, multi-column sorting, pagination, and persistent filter state management fully implemented and verified
- [x] `AYU-ARCH-005-04`: Design product moderation desk layout with automated Schedule E1 poison highlighting fully implemented and verified
- [x] `AYU-ARCH-005-05`: Design regulatory case oversight and consultant workload re-assignment interface fully implemented and verified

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
