# AYU-MKT-001 – Product Discovery, Faceted Filtering & Search UI

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Discovery UI in apps/web/src/features/marketplace/pages/CataloguePage.tsx  

---

## 1. Executive Summary & Objective

Build the responsive catalogue discovery page with instant search, multi-facet filtering, and sorting in apps/web.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-008`
* `AYU-FE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-001-01` | Implement ProductListingPage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop) | `FRONTEND` | Implementation, interface wiring, and validation of implement productlistingpage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop). |
| `AYU-MKT-001-02` | Implement FacetSidebar with category tree, brand multiselect, dosage form pills, and price range slider | `FRONTEND` | Implementation, interface wiring, and validation of implement facetsidebar with category tree, brand multiselect, dosage form pills, and price range slider. |
| `AYU-MKT-001-03` | Implement verified seller filter toggle ("Verified AYUSH Manufacturers Only") | `FRONTEND` | Implementation, interface wiring, and validation of implement verified seller filter toggle ("verified ayush manufacturers only"). |
| `AYU-MKT-001-04` | Implement sorting dropdown (Price: Low to High, High to Low, Most Popular, Newest Classical Formulations) | `FRONTEND` | Implementation, interface wiring, and validation of implement sorting dropdown (price: low to high, high to low, most popular, newest classical formulations). |
| `AYU-MKT-001-05` | Implement dynamic URL query synchronization (?category=taila&sort=price_asc) with Next.js router | `FRONTEND` | Implementation, interface wiring, and validation of implement dynamic url query synchronization (?category=taila&sort=price_asc) with next.js router. |
| `AYU-MKT-001-06` | Write Playwright tests verifying faceted filter selections and product grid updates | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying faceted filter selections and product grid updates. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-001-01`: Implement ProductListingPage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement productlistingpage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-001-02`: Implement FacetSidebar with category tree, brand multiselect, dosage form pills, and price range slider
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement facetsidebar with category tree, brand multiselect, dosage form pills, and price range slider within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-001-03`: Implement verified seller filter toggle ("Verified AYUSH Manufacturers Only")
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement verified seller filter toggle ("verified ayush manufacturers only") within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-001-04`: Implement sorting dropdown (Price: Low to High, High to Low, Most Popular, Newest Classical Formulations)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement sorting dropdown (price: low to high, high to low, most popular, newest classical formulations) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-001-05`: Implement dynamic URL query synchronization (?category=taila&sort=price_asc) with Next.js router
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement dynamic url query synchronization (?category=taila&sort=price_asc) with next.js router within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-001-06`: Write Playwright tests verifying faceted filter selections and product grid updates
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying faceted filter selections and product grid updates within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/marketplace/pages/CataloguePage.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Catalogue renders with responsive grid and filters update results in sub-100ms
- [ ] URL query parameters maintain filter state across page reloads
- [ ] `AYU-MKT-001-01`: Implement ProductListingPage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop) fully implemented and verified
- [ ] `AYU-MKT-001-02`: Implement FacetSidebar with category tree, brand multiselect, dosage form pills, and price range slider fully implemented and verified
- [ ] `AYU-MKT-001-03`: Implement verified seller filter toggle ("Verified AYUSH Manufacturers Only") fully implemented and verified
- [ ] `AYU-MKT-001-04`: Implement sorting dropdown (Price: Low to High, High to Low, Most Popular, Newest Classical Formulations) fully implemented and verified
- [ ] `AYU-MKT-001-05`: Implement dynamic URL query synchronization (?category=taila&sort=price_asc) with Next.js router fully implemented and verified
- [ ] `AYU-MKT-001-06`: Write Playwright tests verifying faceted filter selections and product grid updates fully implemented and verified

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
