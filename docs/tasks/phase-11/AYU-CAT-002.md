# AYU-CAT-002 – Product SKU, Variant & Formulation Schema

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Product models in apps/api/src/modules/products/  

---

## 1. Executive Summary & Objective

Implement product entity schemas supporting multiple packaging variants (e.g. 60 tabs, 120 tabs, 100ml, 500g), barcodes, and Latin binomial ingredients.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-001`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-002-01` | Implement ProductDto supporting title, Ayurvedic name (Sanskrit), dosageForm, classicalReference, and directions | `BACKEND` | Implementation, interface wiring, and validation of implement productdto supporting title, ayurvedic name (sanskrit), dosageform, classicalreference, and directions. |
| `AYU-CAT-002-02` | Implement IngredientDto capturing botanicalName, commonName, partUsed (root, bark, leaf), and extractRatio | `BACKEND` | Implementation, interface wiring, and validation of implement ingredientdto capturing botanicalname, commonname, partused (root, bark, leaf), and extractratio. |
| `AYU-CAT-002-03` | Implement ProductVariantDto capturing skuCode, packSize, barcode (EAN-13), mrpPrice, and wholesaleMoq | `BACKEND` | Implementation, interface wiring, and validation of implement productvariantdto capturing skucode, packsize, barcode (ean-13), mrpprice, and wholesalemoq. |
| `AYU-CAT-002-04` | Enforce unique SKU code constraint across variants within each organization | `BACKEND` | Implementation, interface wiring, and validation of enforce unique sku code constraint across variants within each organization. |
| `AYU-CAT-002-05` | Write tests validating ingredient array validation and variant pricing constraints | `TESTING` | Implementation, interface wiring, and validation of write tests validating ingredient array validation and variant pricing constraints. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-002-01`: Implement ProductDto supporting title, Ayurvedic name (Sanskrit), dosageForm, classicalReference, and directions
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement productdto supporting title, ayurvedic name (sanskrit), dosageform, classicalreference, and directions within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-002-02`: Implement IngredientDto capturing botanicalName, commonName, partUsed (root, bark, leaf), and extractRatio
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement ingredientdto capturing botanicalname, commonname, partused (root, bark, leaf), and extractratio within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-002-03`: Implement ProductVariantDto capturing skuCode, packSize, barcode (EAN-13), mrpPrice, and wholesaleMoq
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement productvariantdto capturing skucode, packsize, barcode (ean-13), mrpprice, and wholesalemoq within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-002-04`: Enforce unique SKU code constraint across variants within each organization
- **Area:** `BACKEND`
- **Objective:** Implement and verify enforce unique sku code constraint across variants within each organization within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-002-05`: Write tests validating ingredient array validation and variant pricing constraints
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating ingredient array validation and variant pricing constraints within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/products/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Products support multiple packaging variants and detailed botanical ingredient lists
- [ ] SKU codes validated for uniqueness
- [ ] `AYU-CAT-002-01`: Implement ProductDto supporting title, Ayurvedic name (Sanskrit), dosageForm, classicalReference, and directions fully implemented and verified
- [ ] `AYU-CAT-002-02`: Implement IngredientDto capturing botanicalName, commonName, partUsed (root, bark, leaf), and extractRatio fully implemented and verified
- [ ] `AYU-CAT-002-03`: Implement ProductVariantDto capturing skuCode, packSize, barcode (EAN-13), mrpPrice, and wholesaleMoq fully implemented and verified
- [ ] `AYU-CAT-002-04`: Enforce unique SKU code constraint across variants within each organization fully implemented and verified
- [ ] `AYU-CAT-002-05`: Write tests validating ingredient array validation and variant pricing constraints fully implemented and verified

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
