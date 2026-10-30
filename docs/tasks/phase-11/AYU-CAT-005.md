# AYU-CAT-005 – Seller Product Creation & Listing Wizard UI

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Listing wizard in apps/web/src/features/products/ProductWizard.tsx  

---

## 1. Executive Summary & Objective

Build the multi-step product creation wizard in apps/web for manufacturers to register SKUs, ingredients, pricing, and images.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-009`
* `AYU-CAT-003`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-005-01` | Implement Step 1: Basic Info (Category, Title, Ayurvedic Sanskrit name, Classical Reference vs Proprietary) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 1: basic info (category, title, ayurvedic sanskrit name, classical reference vs proprietary). |
| `AYU-CAT-005-02` | Implement Step 2: Formulation & Ingredients (Dynamic ingredient adder with botanical name autocomplete) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 2: formulation & ingredients (dynamic ingredient adder with botanical name autocomplete). |
| `AYU-CAT-005-03` | Implement Step 3: Variants & Pricing (MRP, B2C price, Wholesale MOQ, 5x MOQ bulk tier, SKU codes) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 3: variants & pricing (mrp, b2c price, wholesale moq, 5x moq bulk tier, sku codes). |
| `AYU-CAT-005-04` | Implement Step 4: Compliance & Label Artwork (Schedule E1 confirmation, directions, packaging artwork upload) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 4: compliance & label artwork (schedule e1 confirmation, directions, packaging artwork upload). |
| `AYU-CAT-005-05` | Implement Step 5: Review & Submit (Pre-scan summary, terms acceptance, submission to admin moderation queue) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 5: review & submit (pre-scan summary, terms acceptance, submission to admin moderation queue). |
| `AYU-CAT-005-06` | Write Playwright test verifying product creation wizard flow and validation checks | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying product creation wizard flow and validation checks. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-005-01`: Implement Step 1: Basic Info (Category, Title, Ayurvedic Sanskrit name, Classical Reference vs Proprietary)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 1: basic info (category, title, ayurvedic sanskrit name, classical reference vs proprietary) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-005-02`: Implement Step 2: Formulation & Ingredients (Dynamic ingredient adder with botanical name autocomplete)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 2: formulation & ingredients (dynamic ingredient adder with botanical name autocomplete) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-005-03`: Implement Step 3: Variants & Pricing (MRP, B2C price, Wholesale MOQ, 5x MOQ bulk tier, SKU codes)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 3: variants & pricing (mrp, b2c price, wholesale moq, 5x moq bulk tier, sku codes) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-005-04`: Implement Step 4: Compliance & Label Artwork (Schedule E1 confirmation, directions, packaging artwork upload)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 4: compliance & label artwork (schedule e1 confirmation, directions, packaging artwork upload) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-005-05`: Implement Step 5: Review & Submit (Pre-scan summary, terms acceptance, submission to admin moderation queue)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 5: review & submit (pre-scan summary, terms acceptance, submission to admin moderation queue) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-005-06`: Write Playwright test verifying product creation wizard flow and validation checks
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying product creation wizard flow and validation checks within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/products/ProductWizard.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Multi-step wizard allows manufacturers to submit complete product profiles with formulation disclosures
- [ ] Submissions routed directly to admin moderation queue
- [ ] `AYU-CAT-005-01`: Implement Step 1: Basic Info (Category, Title, Ayurvedic Sanskrit name, Classical Reference vs Proprietary) fully implemented and verified
- [ ] `AYU-CAT-005-02`: Implement Step 2: Formulation & Ingredients (Dynamic ingredient adder with botanical name autocomplete) fully implemented and verified
- [ ] `AYU-CAT-005-03`: Implement Step 3: Variants & Pricing (MRP, B2C price, Wholesale MOQ, 5x MOQ bulk tier, SKU codes) fully implemented and verified
- [ ] `AYU-CAT-005-04`: Implement Step 4: Compliance & Label Artwork (Schedule E1 confirmation, directions, packaging artwork upload) fully implemented and verified
- [ ] `AYU-CAT-005-05`: Implement Step 5: Review & Submit (Pre-scan summary, terms acceptance, submission to admin moderation queue) fully implemented and verified
- [ ] `AYU-CAT-005-06`: Write Playwright test verifying product creation wizard flow and validation checks fully implemented and verified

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
