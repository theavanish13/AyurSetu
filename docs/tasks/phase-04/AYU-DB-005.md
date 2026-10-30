# AYU-DB-005 – Product Catalogue, Formulation & Inventory Prisma Models

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-005`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Product catalogue schema additions in apps/api/prisma/schema.prisma  

---

## 1. Executive Summary & Objective

Implement Prisma models for categories, products, formulations, classical citations, Schedule E1 flags, and inventory.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-003`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-005-01` | Implement Category model supporting the 8 core Ayurvedic categories and hierarchical nesting | `DATABASE` | Implementation, interface wiring, and validation of implement category model supporting the 8 core ayurvedic categories and hierarchical nesting. |
| `AYU-DB-005-02` | Implement Product model with classical reference text, Latin binomials, formulation type, and Schedule E1 flag | `DATABASE` | Implementation, interface wiring, and validation of implement product model with classical reference text, latin binomials, formulation type, and schedule e1 flag. |
| `AYU-DB-005-03` | Implement ProductVariant model for packaging sizes (e.g. 100ml, 200ml, 500g), SKU codes, and barcodes | `DATABASE` | Implementation, interface wiring, and validation of implement productvariant model for packaging sizes (e.g. 100ml, 200ml, 500g), sku codes, and barcodes. |
| `AYU-DB-005-04` | Implement BatchCOA model for lab analysis reports (heavy metals, microbiological, pesticide residues) | `DATABASE` | Implementation, interface wiring, and validation of implement batchcoa model for lab analysis reports (heavy metals, microbiological, pesticide residues). |
| `AYU-DB-005-05` | Implement InventoryItem model supporting multi-warehouse stock levels and reorder alerts | `DATABASE` | Implementation, interface wiring, and validation of implement inventoryitem model supporting multi-warehouse stock levels and reorder alerts. |
| `AYU-DB-005-06` | Implement ProductModerationLog model capturing compliance officer remarks and rejection reasons | `DATABASE` | Implementation, interface wiring, and validation of implement productmoderationlog model capturing compliance officer remarks and rejection reasons. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-005-01`: Implement Category model supporting the 8 core Ayurvedic categories and hierarchical nesting
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement category model supporting the 8 core ayurvedic categories and hierarchical nesting within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-005-02`: Implement Product model with classical reference text, Latin binomials, formulation type, and Schedule E1 flag
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement product model with classical reference text, latin binomials, formulation type, and schedule e1 flag within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-005-03`: Implement ProductVariant model for packaging sizes (e.g. 100ml, 200ml, 500g), SKU codes, and barcodes
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement productvariant model for packaging sizes (e.g. 100ml, 200ml, 500g), sku codes, and barcodes within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-005-04`: Implement BatchCOA model for lab analysis reports (heavy metals, microbiological, pesticide residues)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement batchcoa model for lab analysis reports (heavy metals, microbiological, pesticide residues) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-005-05`: Implement InventoryItem model supporting multi-warehouse stock levels and reorder alerts
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement inventoryitem model supporting multi-warehouse stock levels and reorder alerts within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-005-06`: Implement ProductModerationLog model capturing compliance officer remarks and rejection reasons
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement productmoderationlog model capturing compliance officer remarks and rejection reasons within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/schema.prisma`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Models enforce Schedule E1 poison flagging and classical pharmacopeia citations
- [x] Variant and batch COA relationships verified with proper foreign key cascades
- [x] `AYU-DB-005-01`: Implement Category model supporting the 8 core Ayurvedic categories and hierarchical nesting fully implemented and verified
- [x] `AYU-DB-005-02`: Implement Product model with classical reference text, Latin binomials, formulation type, and Schedule E1 flag fully implemented and verified
- [x] `AYU-DB-005-03`: Implement ProductVariant model for packaging sizes (e.g. 100ml, 200ml, 500g), SKU codes, and barcodes fully implemented and verified
- [x] `AYU-DB-005-04`: Implement BatchCOA model for lab analysis reports (heavy metals, microbiological, pesticide residues) fully implemented and verified
- [x] `AYU-DB-005-05`: Implement InventoryItem model supporting multi-warehouse stock levels and reorder alerts fully implemented and verified
- [x] `AYU-DB-005-06`: Implement ProductModerationLog model capturing compliance officer remarks and rejection reasons fully implemented and verified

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
