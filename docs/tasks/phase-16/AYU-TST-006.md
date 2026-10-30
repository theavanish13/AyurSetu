# AYU-TST-006 – Cross-Browser & Device Responsiveness Testing

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-006`  
**Status:** `BACKLOG`  
**Priority:** `MEDIUM`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Cross-browser test report in docs/testing/cross-browser-report.md  

---

## 1. Executive Summary & Objective

Validate visual fidelity, touch interactions, and layout stability across desktop, tablet, and mobile form factors.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-010`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-006-01` | Test public marketplace across mobile viewports (iOS Safari, Android Chrome, 375px to 430px) | `TESTING` | Implementation, interface wiring, and validation of test public marketplace across mobile viewports (ios safari, android chrome, 375px to 430px). |
| `AYU-TST-006-02` | Test admin dashboard across tablet and desktop resolutions (1024px, 1440px, 1920px) | `TESTING` | Implementation, interface wiring, and validation of test admin dashboard across tablet and desktop resolutions (1024px, 1440px, 1920px). |
| `AYU-TST-006-03` | Verify touch gesture support on 3-way product comparison matrix and image gallery carousels | `TESTING` | Implementation, interface wiring, and validation of verify touch gesture support on 3-way product comparison matrix and image gallery carousels. |
| `AYU-TST-006-04` | Check Cumulative Layout Shift (CLS < 0.1) and Largest Contentful Paint (LCP < 2.5s) on mobile devices | `TESTING` | Implementation, interface wiring, and validation of check cumulative layout shift (cls < 0.1) and largest contentful paint (lcp < 2.5s) on mobile devices. |
| `AYU-TST-006-05` | Document responsive layout test results across target matrix | `DOCUMENTATION` | Implementation, interface wiring, and validation of document responsive layout test results across target matrix. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-006-01`: Test public marketplace across mobile viewports (iOS Safari, Android Chrome, 375px to 430px)
- **Area:** `TESTING`
- **Objective:** Implement and verify test public marketplace across mobile viewports (ios safari, android chrome, 375px to 430px) within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-006-02`: Test admin dashboard across tablet and desktop resolutions (1024px, 1440px, 1920px)
- **Area:** `TESTING`
- **Objective:** Implement and verify test admin dashboard across tablet and desktop resolutions (1024px, 1440px, 1920px) within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-006-03`: Verify touch gesture support on 3-way product comparison matrix and image gallery carousels
- **Area:** `TESTING`
- **Objective:** Implement and verify verify touch gesture support on 3-way product comparison matrix and image gallery carousels within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-006-04`: Check Cumulative Layout Shift (CLS < 0.1) and Largest Contentful Paint (LCP < 2.5s) on mobile devices
- **Area:** `TESTING`
- **Objective:** Implement and verify check cumulative layout shift (cls < 0.1) and largest contentful paint (lcp < 2.5s) on mobile devices within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-006-05`: Document responsive layout test results across target matrix
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document responsive layout test results across target matrix within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/testing/cross-browser-report.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Core Web Vitals meet Google benchmarks on mobile and desktop
- [ ] Responsive layouts render with zero visual artifacts or overflow
- [ ] `AYU-TST-006-01`: Test public marketplace across mobile viewports (iOS Safari, Android Chrome, 375px to 430px) fully implemented and verified
- [ ] `AYU-TST-006-02`: Test admin dashboard across tablet and desktop resolutions (1024px, 1440px, 1920px) fully implemented and verified
- [ ] `AYU-TST-006-03`: Verify touch gesture support on 3-way product comparison matrix and image gallery carousels fully implemented and verified
- [ ] `AYU-TST-006-04`: Check Cumulative Layout Shift (CLS < 0.1) and Largest Contentful Paint (LCP < 2.5s) on mobile devices fully implemented and verified
- [ ] `AYU-TST-006-05`: Document responsive layout test results across target matrix fully implemented and verified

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
