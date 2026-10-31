# AYU-FE-004 – shadcn/ui Component Library Setup & Custom Primitives

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-004`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Component library in packages/ui/src/components/  

---

## 1. Executive Summary & Objective

Install and configure the shadcn/ui primitive library and extend it with custom Ayurvedic badges, verified seller chips, and comparison widgets.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-003`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-004-01` | Install base shadcn/ui primitives: Button, Input, Select, Checkbox, Dialog, DropdownMenu, Tabs, Sheet, Tooltip | `FRONTEND` | Implementation, interface wiring, and validation of install base shadcn/ui primitives: button, input, select, checkbox, dialog, dropdownmenu, tabs, sheet, tooltip. |
| `AYU-FE-004-02` | Create custom VerifiedBadge component with Level 1-4 indicator pills and inspection tooltip | `FRONTEND` | Implementation, interface wiring, and validation of create custom verifiedbadge component with level 1-4 indicator pills and inspection tooltip. |
| `AYU-FE-004-03` | Create custom ScheduleE1Warning pill for prominent statutory poison disclosures | `FRONTEND` | Implementation, interface wiring, and validation of create custom schedulee1warning pill for prominent statutory poison disclosures. |
| `AYU-FE-004-04` | Create custom ClassicalCitationBadge rendering classical Samhita references with expandable citations | `FRONTEND` | Implementation, interface wiring, and validation of create custom classicalcitationbadge rendering classical samhita references with expandable citations. |
| `AYU-FE-004-05` | Create custom StatusChip component supporting all 10 regulatory case stages and 5 order stages | `FRONTEND` | Implementation, interface wiring, and validation of create custom statuschip component supporting all 10 regulatory case stages and 5 order stages. |
| `AYU-FE-004-06` | Write Storybook stories or visual test fixtures documenting all custom components | `FRONTEND` | Implementation, interface wiring, and validation of write storybook stories or visual test fixtures documenting all custom components. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-004-01`: Install base shadcn/ui primitives: Button, Input, Select, Checkbox, Dialog, DropdownMenu, Tabs, Sheet, Tooltip
- **Area:** `FRONTEND`
- **Objective:** Implement and verify install base shadcn/ui primitives: button, input, select, checkbox, dialog, dropdownmenu, tabs, sheet, tooltip within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-004-02`: Create custom VerifiedBadge component with Level 1-4 indicator pills and inspection tooltip
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create custom verifiedbadge component with level 1-4 indicator pills and inspection tooltip within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-004-03`: Create custom ScheduleE1Warning pill for prominent statutory poison disclosures
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create custom schedulee1warning pill for prominent statutory poison disclosures within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-004-04`: Create custom ClassicalCitationBadge rendering classical Samhita references with expandable citations
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create custom classicalcitationbadge rendering classical samhita references with expandable citations within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-004-05`: Create custom StatusChip component supporting all 10 regulatory case stages and 5 order stages
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create custom statuschip component supporting all 10 regulatory case stages and 5 order stages within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-004-06`: Write Storybook stories or visual test fixtures documenting all custom components
- **Area:** `FRONTEND`
- **Objective:** Implement and verify write storybook stories or visual test fixtures documenting all custom components within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/src/components/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All shadcn/ui primitives render with AyurSetu design tokens
- [x] Custom statutory badges and status chips display cleanly across both apps
- [x] `AYU-FE-004-01`: Install base shadcn/ui primitives: Button, Input, Select, Checkbox, Dialog, DropdownMenu, Tabs, Sheet, Tooltip fully implemented and verified
- [x] `AYU-FE-004-02`: Create custom VerifiedBadge component with Level 1-4 indicator pills and inspection tooltip fully implemented and verified
- [x] `AYU-FE-004-03`: Create custom ScheduleE1Warning pill for prominent statutory poison disclosures fully implemented and verified
- [x] `AYU-FE-004-04`: Create custom ClassicalCitationBadge rendering classical Samhita references with expandable citations fully implemented and verified
- [x] `AYU-FE-004-05`: Create custom StatusChip component supporting all 10 regulatory case stages and 5 order stages fully implemented and verified
- [x] `AYU-FE-004-06`: Write Storybook stories or visual test fixtures documenting all custom components fully implemented and verified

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
