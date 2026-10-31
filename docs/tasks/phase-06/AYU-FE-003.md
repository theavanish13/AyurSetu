# AYU-FE-003 – Tailwind CSS 4 Design Tokens & Authentic Ayurvedic Theme

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-003`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Tailwind theme configuration in packages/ui/src/styles/  

---

## 1. Executive Summary & Objective

Configure Tailwind CSS 4 design tokens incorporating the exact authentic Ayurvedic color palette, typography, and spacing from the prototype.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-001`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-003-01` | Configure primary brand colors: Forest (#0d3d29), Leaf (#297148), Sage (#dae8c3), Warm Gold (#8b5a09) | `FRONTEND` | Implementation, interface wiring, and validation of configure primary brand colors: forest (#0d3d29), leaf (#297148), sage (#dae8c3), warm gold (#8b5a09). |
| `AYU-FE-003-02` | Configure semantic status colors: Verified Green (#15803d), Pending Amber (#b45309), Deficient Red (#b91c1c), Info Blue (#1d4ed8) | `FRONTEND` | Implementation, interface wiring, and validation of configure semantic status colors: verified green (#15803d), pending amber (#b45309), deficient red (#b91c1c), info blue (#1d4ed8). |
| `AYU-FE-003-03` | Configure typography scales, font pairings, and line heights for classical Ayurvedic Sanskrit terms and modern UI | `FRONTEND` | Implementation, interface wiring, and validation of configure typography scales, font pairings, and line heights for classical ayurvedic sanskrit terms and modern ui. |
| `AYU-FE-003-04` | Configure custom elevation shadows, card border radiuses, and badge pill utilities | `FRONTEND` | Implementation, interface wiring, and validation of configure custom elevation shadows, card border radiuses, and badge pill utilities. |
| `AYU-FE-003-05` | Verify dark mode and light mode contrast ratios against WCAG 2.1 AA standards | `FRONTEND` | Implementation, interface wiring, and validation of verify dark mode and light mode contrast ratios against wcag 2.1 aa standards. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-003-01`: Configure primary brand colors: Forest (#0d3d29), Leaf (#297148), Sage (#dae8c3), Warm Gold (#8b5a09)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure primary brand colors: forest (#0d3d29), leaf (#297148), sage (#dae8c3), warm gold (#8b5a09) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-003-02`: Configure semantic status colors: Verified Green (#15803d), Pending Amber (#b45309), Deficient Red (#b91c1c), Info Blue (#1d4ed8)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure semantic status colors: verified green (#15803d), pending amber (#b45309), deficient red (#b91c1c), info blue (#1d4ed8) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-003-03`: Configure typography scales, font pairings, and line heights for classical Ayurvedic Sanskrit terms and modern UI
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure typography scales, font pairings, and line heights for classical ayurvedic sanskrit terms and modern ui within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-003-04`: Configure custom elevation shadows, card border radiuses, and badge pill utilities
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure custom elevation shadows, card border radiuses, and badge pill utilities within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-003-05`: Verify dark mode and light mode contrast ratios against WCAG 2.1 AA standards
- **Area:** `FRONTEND`
- **Objective:** Implement and verify verify dark mode and light mode contrast ratios against wcag 2.1 aa standards within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/src/styles/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Tailwind CSS 4 theme matches exact prototype color codes and aesthetic typography
- [x] WCAG 2.1 AA contrast compliance achieved across all text and interactive elements
- [x] `AYU-FE-003-01`: Configure primary brand colors: Forest (#0d3d29), Leaf (#297148), Sage (#dae8c3), Warm Gold (#8b5a09) fully implemented and verified
- [x] `AYU-FE-003-02`: Configure semantic status colors: Verified Green (#15803d), Pending Amber (#b45309), Deficient Red (#b91c1c), Info Blue (#1d4ed8) fully implemented and verified
- [x] `AYU-FE-003-03`: Configure typography scales, font pairings, and line heights for classical Ayurvedic Sanskrit terms and modern UI fully implemented and verified
- [x] `AYU-FE-003-04`: Configure custom elevation shadows, card border radiuses, and badge pill utilities fully implemented and verified
- [x] `AYU-FE-003-05`: Verify dark mode and light mode contrast ratios against WCAG 2.1 AA standards fully implemented and verified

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
