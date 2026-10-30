# AYU-MKT-003 – Interactive 3-Way Product Comparison Matrix

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-003`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Comparison matrix in apps/web/src/features/marketplace/components/ProductComparison.tsx  

---

## 1. Executive Summary & Objective

Implement the interactive product comparison engine allowing side-by-side evaluation of up to 3 Ayurvedic products.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-002`
* `AYU-FE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-003-01` | Implement CompareTray flyout bar docked at bottom of screen displaying up to 3 selected products | `FRONTEND` | Implementation, interface wiring, and validation of implement comparetray flyout bar docked at bottom of screen displaying up to 3 selected products. |
| `AYU-MKT-003-02` | Implement CompareModal side-by-side matrix comparing price, unit cost, key actives, and extract ratios | `FRONTEND` | Implementation, interface wiring, and validation of implement comparemodal side-by-side matrix comparing price, unit cost, key actives, and extract ratios. |
| `AYU-MKT-003-03` | Compare classical reference authority (e.g. Bhaishajya Ratnavali vs Proprietary Patent) | `FRONTEND` | Implementation, interface wiring, and validation of compare classical reference authority (e.g. bhaishajya ratnavali vs proprietary patent). |
| `AYU-MKT-003-04` | Compare quality certifications (Schedule T GMP, ISO, NABL Heavy Metal Tested) | `FRONTEND` | Implementation, interface wiring, and validation of compare quality certifications (schedule t gmp, iso, nabl heavy metal tested). |
| `AYU-MKT-003-05` | Compare minimum order quantities and shelf life expiration dates | `FRONTEND` | Implementation, interface wiring, and validation of compare minimum order quantities and shelf life expiration dates. |
| `AYU-MKT-003-06` | Write Playwright tests verifying adding/removing products and modal rendering | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying adding/removing products and modal rendering. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-003-01`: Implement CompareTray flyout bar docked at bottom of screen displaying up to 3 selected products
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement comparetray flyout bar docked at bottom of screen displaying up to 3 selected products within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-003-02`: Implement CompareModal side-by-side matrix comparing price, unit cost, key actives, and extract ratios
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement comparemodal side-by-side matrix comparing price, unit cost, key actives, and extract ratios within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-003-03`: Compare classical reference authority (e.g. Bhaishajya Ratnavali vs Proprietary Patent)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compare classical reference authority (e.g. bhaishajya ratnavali vs proprietary patent) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-003-04`: Compare quality certifications (Schedule T GMP, ISO, NABL Heavy Metal Tested)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compare quality certifications (schedule t gmp, iso, nabl heavy metal tested) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-003-05`: Compare minimum order quantities and shelf life expiration dates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compare minimum order quantities and shelf life expiration dates within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-003-06`: Write Playwright tests verifying adding/removing products and modal rendering
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying adding/removing products and modal rendering within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/marketplace/components/ProductComparison.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Users can compare up to 3 products side-by-side with clear distinction of formulation and quality metrics
- [ ] Tray persists across navigation and allows quick 1-click removal
- [ ] `AYU-MKT-003-01`: Implement CompareTray flyout bar docked at bottom of screen displaying up to 3 selected products fully implemented and verified
- [ ] `AYU-MKT-003-02`: Implement CompareModal side-by-side matrix comparing price, unit cost, key actives, and extract ratios fully implemented and verified
- [ ] `AYU-MKT-003-03`: Compare classical reference authority (e.g. Bhaishajya Ratnavali vs Proprietary Patent) fully implemented and verified
- [ ] `AYU-MKT-003-04`: Compare quality certifications (Schedule T GMP, ISO, NABL Heavy Metal Tested) fully implemented and verified
- [ ] `AYU-MKT-003-05`: Compare minimum order quantities and shelf life expiration dates fully implemented and verified
- [ ] `AYU-MKT-003-06`: Write Playwright tests verifying adding/removing products and modal rendering fully implemented and verified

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
