# AYU-CAT-001 – 8-Category Ayurvedic Product Taxonomy & Classical Citations

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Category module in apps/api/src/modules/categories/ and apps/web/src/features/marketplace/  

---

## 1. Executive Summary & Objective

Implement the 8 core product categories from the prototype with descriptions, icons, and classical Samhita authority links.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-005`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-001-01` | Seed the 8 core categories: Classical Formulations, Proprietary ASU, Single Herb Extracts, Herbal Teas, Personal Care, Medicated Oils & Ghee, Bulk Raw Botanicals, Wellness Supplements | `DATABASE` | Implementation, interface wiring, and validation of seed the 8 core categories: classical formulations, proprietary asu, single herb extracts, herbal teas, personal care, medicated oils & ghee, bulk raw botanicals, wellness supplements. |
| `AYU-CAT-001-02` | Implement CategoryService providing hierarchical retrieval, product count aggregation, and active filtering | `BACKEND` | Implementation, interface wiring, and validation of implement categoryservice providing hierarchical retrieval, product count aggregation, and active filtering. |
| `AYU-CAT-001-03` | Implement ClassicalCitation schema linking products to Charaka Samhita, Sushruta Samhita, Sharangadhara, etc. | `BACKEND` | Implementation, interface wiring, and validation of implement classicalcitation schema linking products to charaka samhita, sushruta samhita, sharangadhara, etc.. |
| `AYU-CAT-001-04` | Build CategoryGrid component in apps/web displaying all 8 categories with authentic botanical iconography | `FRONTEND` | Implementation, interface wiring, and validation of build categorygrid component in apps/web displaying all 8 categories with authentic botanical iconography. |
| `AYU-CAT-001-05` | Build CategoryMegaMenu in public header allowing one-click browsing across categories | `FRONTEND` | Implementation, interface wiring, and validation of build categorymegamenu in public header allowing one-click browsing across categories. |
| `AYU-CAT-001-06` | Write unit tests verifying category hierarchy and product count aggregation | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying category hierarchy and product count aggregation. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-001-01`: Seed the 8 core categories: Classical Formulations, Proprietary ASU, Single Herb Extracts, Herbal Teas, Personal Care, Medicated Oils & Ghee, Bulk Raw Botanicals, Wellness Supplements
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed the 8 core categories: classical formulations, proprietary asu, single herb extracts, herbal teas, personal care, medicated oils & ghee, bulk raw botanicals, wellness supplements within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-001-02`: Implement CategoryService providing hierarchical retrieval, product count aggregation, and active filtering
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement categoryservice providing hierarchical retrieval, product count aggregation, and active filtering within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-001-03`: Implement ClassicalCitation schema linking products to Charaka Samhita, Sushruta Samhita, Sharangadhara, etc.
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement classicalcitation schema linking products to charaka samhita, sushruta samhita, sharangadhara, etc. within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-001-04`: Build CategoryGrid component in apps/web displaying all 8 categories with authentic botanical iconography
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build categorygrid component in apps/web displaying all 8 categories with authentic botanical iconography within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-001-05`: Build CategoryMegaMenu in public header allowing one-click browsing across categories
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build categorymegamenu in public header allowing one-click browsing across categories within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-001-06`: Write unit tests verifying category hierarchy and product count aggregation
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying category hierarchy and product count aggregation within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/categories/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] All 8 categories browsable with accurate Ayurvedic subcategories and classical citations
- [ ] Category navigation accessible from header mega-menu and homepage grid
- [ ] `AYU-CAT-001-01`: Seed the 8 core categories: Classical Formulations, Proprietary ASU, Single Herb Extracts, Herbal Teas, Personal Care, Medicated Oils & Ghee, Bulk Raw Botanicals, Wellness Supplements fully implemented and verified
- [ ] `AYU-CAT-001-02`: Implement CategoryService providing hierarchical retrieval, product count aggregation, and active filtering fully implemented and verified
- [ ] `AYU-CAT-001-03`: Implement ClassicalCitation schema linking products to Charaka Samhita, Sushruta Samhita, Sharangadhara, etc. fully implemented and verified
- [ ] `AYU-CAT-001-04`: Build CategoryGrid component in apps/web displaying all 8 categories with authentic botanical iconography fully implemented and verified
- [ ] `AYU-CAT-001-05`: Build CategoryMegaMenu in public header allowing one-click browsing across categories fully implemented and verified
- [ ] `AYU-CAT-001-06`: Write unit tests verifying category hierarchy and product count aggregation fully implemented and verified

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
