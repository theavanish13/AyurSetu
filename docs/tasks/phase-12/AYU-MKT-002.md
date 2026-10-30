# AYU-MKT-002 – Product Detail Page (PDP) with Classical Citations & Latin Binomials

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** PDP in apps/web/src/features/marketplace/pages/ProductDetailPage.tsx  

---

## 1. Executive Summary & Objective

Build the compliant PDP presenting rich Ayurvedic statutory disclosures, ingredient Latin names, dosage directions, and COA downloads.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-002`
* `AYU-CAT-003`
* `AYU-CAT-004`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-002-01` | Implement ProductDetailPage layout with image gallery, thumbnail selector, and zoom lens | `FRONTEND` | Implementation, interface wiring, and validation of implement productdetailpage layout with image gallery, thumbnail selector, and zoom lens. |
| `AYU-MKT-002-02` | Display ClassicalReferenceBanner linking to authoritative texts (Charaka, Sushruta, Sharangadhara) | `FRONTEND` | Implementation, interface wiring, and validation of display classicalreferencebanner linking to authoritative texts (charaka, sushruta, sharangadhara). |
| `AYU-MKT-002-03` | Display FullIngredientsTable with Sanskrit names, Latin binomials, plant parts used, and extract ratios | `FRONTEND` | Implementation, interface wiring, and validation of display fullingredientstable with sanskrit names, latin binomials, plant parts used, and extract ratios. |
| `AYU-MKT-002-04` | Display ScheduleE1CautionCard prominent warning if formulation contains restricted ingredients | `FRONTEND` | Implementation, interface wiring, and validation of display schedulee1cautioncard prominent warning if formulation contains restricted ingredients. |
| `AYU-MKT-002-05` | Implement VariantSelector updating active price, SKU, packaging size, and stock availability | `FRONTEND` | Implementation, interface wiring, and validation of implement variantselector updating active price, sku, packaging size, and stock availability. |
| `AYU-MKT-002-06` | Provide verified batch Certificate of Analysis (COA) download modal with heavy metal test metrics | `FRONTEND` | Implementation, interface wiring, and validation of provide verified batch certificate of analysis (coa) download modal with heavy metal test metrics. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-002-01`: Implement ProductDetailPage layout with image gallery, thumbnail selector, and zoom lens
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement productdetailpage layout with image gallery, thumbnail selector, and zoom lens within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-002-02`: Display ClassicalReferenceBanner linking to authoritative texts (Charaka, Sushruta, Sharangadhara)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display classicalreferencebanner linking to authoritative texts (charaka, sushruta, sharangadhara) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-002-03`: Display FullIngredientsTable with Sanskrit names, Latin binomials, plant parts used, and extract ratios
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display fullingredientstable with sanskrit names, latin binomials, plant parts used, and extract ratios within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-002-04`: Display ScheduleE1CautionCard prominent warning if formulation contains restricted ingredients
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display schedulee1cautioncard prominent warning if formulation contains restricted ingredients within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-002-05`: Implement VariantSelector updating active price, SKU, packaging size, and stock availability
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement variantselector updating active price, sku, packaging size, and stock availability within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-002-06`: Provide verified batch Certificate of Analysis (COA) download modal with heavy metal test metrics
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide verified batch certificate of analysis (coa) download modal with heavy metal test metrics within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/marketplace/pages/ProductDetailPage.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] PDP provides full statutory transparency and classical references
- [ ] Variant switching updates price and stock instantly
- [ ] `AYU-MKT-002-01`: Implement ProductDetailPage layout with image gallery, thumbnail selector, and zoom lens fully implemented and verified
- [ ] `AYU-MKT-002-02`: Display ClassicalReferenceBanner linking to authoritative texts (Charaka, Sushruta, Sharangadhara) fully implemented and verified
- [ ] `AYU-MKT-002-03`: Display FullIngredientsTable with Sanskrit names, Latin binomials, plant parts used, and extract ratios fully implemented and verified
- [ ] `AYU-MKT-002-04`: Display ScheduleE1CautionCard prominent warning if formulation contains restricted ingredients fully implemented and verified
- [ ] `AYU-MKT-002-05`: Implement VariantSelector updating active price, SKU, packaging size, and stock availability fully implemented and verified
- [ ] `AYU-MKT-002-06`: Provide verified batch Certificate of Analysis (COA) download modal with heavy metal test metrics fully implemented and verified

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
