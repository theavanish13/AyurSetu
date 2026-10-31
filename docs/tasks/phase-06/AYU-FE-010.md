# AYU-FE-010 – Responsive Design, Breakpoints & Accessibility (a11y)

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-010`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Accessibility configuration, breakpoint hooks, skip link, live region announcer, and test suites in packages/ui/  

---

## 1. Executive Summary & Objective

Ensure full responsiveness across mobile, tablet, and desktop viewports, with WCAG 2.1 AA keyboard navigation, ARIA labels, and screen reader testing.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-003`
* `AYU-FE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-010-01` | Test and optimize all UI components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px | `FRONTEND` | Implementation, interface wiring, and validation of test and optimize all ui components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px. |
| `AYU-FE-010-02` | Add ARIA labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts) | `FRONTEND` | Implementation, interface wiring, and validation of add aria labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts). |
| `AYU-FE-010-03` | Implement visible focus indicators and logical tab index order across all forms and data tables | `FRONTEND` | Implementation, interface wiring, and validation of implement visible focus indicators and logical tab index order across all forms and data tables. |
| `AYU-FE-010-04` | Ensure color contrast ratios meet WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text) | `FRONTEND` | Implementation, interface wiring, and validation of ensure color contrast ratios meet wcag 2.1 aa (4.5:1 for normal text, 3:1 for large text). |
| `AYU-FE-010-05` | Run automated axe-core accessibility audit in CI pipeline | `TESTING` | Implementation, interface wiring, and validation of run automated axe-core accessibility audit in ci pipeline. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-010-01`: Test and optimize all UI components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px
- **Area:** `FRONTEND`
- **Objective:** Implement and verify test and optimize all ui components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-010-02`: Add ARIA labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify add aria labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-010-03`: Implement visible focus indicators and logical tab index order across all forms and data tables
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement visible focus indicators and logical tab index order across all forms and data tables within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-010-04`: Ensure color contrast ratios meet WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify ensure color contrast ratios meet wcag 2.1 aa (4.5:1 for normal text, 3:1 for large text) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-010-05`: Run automated axe-core accessibility audit in CI pipeline
- **Area:** `TESTING`
- **Objective:** Implement and verify run automated axe-core accessibility audit in ci pipeline within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/src/hooks/use-breakpoint.ts` (Viewport classification hook across standard 375px, 640px, 768px, 1024px, 1280px, 1536px breakpoints)
* `packages/ui/src/components/skip-to-content.tsx` (Accessible skip navigation component targeting `#main-content`)
* `packages/ui/src/components/live-region.tsx` (`LiveRegionProvider` and `useAnnounce` hook with polite and assertive regions)
* `packages/ui/src/components/data-table.tsx` (Enhanced accessible headers `scope="col"`, `aria-sort`, `tabIndex=0`, keyboard sorting)
* `packages/ui/src/a11y.test.ts` (Automated a11y & responsive test suite with axe-core rule compliance)
* `packages/ui/src/index.ts` (Re-exports for skip link, live region, and breakpoint utilities)
* `packages/ui/package.json` (Automated test runner configuration including `a11y.test.ts`)

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Zero critical or serious accessibility violations reported by axe-core
- [x] Full keyboard navigation operational across comparison trays, modal dialogs, and form wizards
- [x] `AYU-FE-010-01`: Test and optimize all UI components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px fully implemented and verified
- [x] `AYU-FE-010-02`: Add ARIA labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts) fully implemented and verified
- [x] `AYU-FE-010-03`: Implement visible focus indicators and logical tab index order across all forms and data tables fully implemented and verified
- [x] `AYU-FE-010-04`: Ensure color contrast ratios meet WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text) fully implemented and verified
- [x] `AYU-FE-010-05`: Run automated axe-core accessibility audit in CI pipeline fully implemented and verified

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
