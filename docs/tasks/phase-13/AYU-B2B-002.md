# AYU-B2B-002 – Tiered Wholesale Pricing & 5x MOQ 8% Volume Discount Engine

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Pricing engine in apps/api/src/modules/b2b/pricing.service.ts  

---

## 1. Executive Summary & Objective

Implement the mathematical wholesale pricing engine applying base MOQ discounts and an additional 8% discount for 5× MOQ orders.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-001`
* `AYU-CAT-002`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-002-01` | Codify wholesale formula: Base Wholesale Price at Standard MOQ; Tier 2 (5× MOQ) = Base Wholesale Price * 0.92 (8% off) | `BACKEND` | Implementation, interface wiring, and validation of codify wholesale formula: base wholesale price at standard moq; tier 2 (5× moq) = base wholesale price * 0.92 (8% off). |
| `AYU-B2B-002-02` | Implement GET /b2b/products/:id/price-tiers returning MOQ breaks, unit rates, and estimated gross savings | `BACKEND` | Implementation, interface wiring, and validation of implement get /b2b/products/:id/price-tiers returning moq breaks, unit rates, and estimated gross savings. |
| `AYU-B2B-002-03` | Build WholesalePricingTierCard in PDP showing interactive tier buttons (Standard MOQ vs 5× Bulk Tier) | `FRONTEND` | Implementation, interface wiring, and validation of build wholesalepricingtiercard in pdp showing interactive tier buttons (standard moq vs 5× bulk tier). |
| `AYU-B2B-002-04` | Enforce strict cart quantity step intervals matching minimum order quantities | `FRONTEND` | Implementation, interface wiring, and validation of enforce strict cart quantity step intervals matching minimum order quantities. |
| `AYU-B2B-002-05` | Write unit tests verifying calculation precision and rounding according to Indian accounting standards | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying calculation precision and rounding according to indian accounting standards. |
| `AYU-B2B-002-06` | Verify pricing tier outputs against prototype reference benchmarks (e.g. Ashwagandha 50 units ₹349; 250 units ₹321) | `TESTING` | Implementation, interface wiring, and validation of verify pricing tier outputs against prototype reference benchmarks (e.g. ashwagandha 50 units ₹349; 250 units ₹321). |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-002-01`: Codify wholesale formula: Base Wholesale Price at Standard MOQ; Tier 2 (5× MOQ) = Base Wholesale Price * 0.92 (8% off)
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify wholesale formula: base wholesale price at standard moq; tier 2 (5× moq) = base wholesale price * 0.92 (8% off) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-002-02`: Implement GET /b2b/products/:id/price-tiers returning MOQ breaks, unit rates, and estimated gross savings
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /b2b/products/:id/price-tiers returning moq breaks, unit rates, and estimated gross savings within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-002-03`: Build WholesalePricingTierCard in PDP showing interactive tier buttons (Standard MOQ vs 5× Bulk Tier)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build wholesalepricingtiercard in pdp showing interactive tier buttons (standard moq vs 5× bulk tier) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-002-04`: Enforce strict cart quantity step intervals matching minimum order quantities
- **Area:** `FRONTEND`
- **Objective:** Implement and verify enforce strict cart quantity step intervals matching minimum order quantities within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-002-05`: Write unit tests verifying calculation precision and rounding according to Indian accounting standards
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying calculation precision and rounding according to indian accounting standards within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-002-06`: Verify pricing tier outputs against prototype reference benchmarks (e.g. Ashwagandha 50 units ₹349; 250 units ₹321)
- **Area:** `TESTING`
- **Objective:** Implement and verify verify pricing tier outputs against prototype reference benchmarks (e.g. ashwagandha 50 units ₹349; 250 units ₹321) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/b2b/pricing.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Pricing calculations match prototype math with 100% precision
- [ ] 5× MOQ bulk tier provides exact 8% additional savings
- [ ] `AYU-B2B-002-01`: Codify wholesale formula: Base Wholesale Price at Standard MOQ; Tier 2 (5× MOQ) = Base Wholesale Price * 0.92 (8% off) fully implemented and verified
- [ ] `AYU-B2B-002-02`: Implement GET /b2b/products/:id/price-tiers returning MOQ breaks, unit rates, and estimated gross savings fully implemented and verified
- [ ] `AYU-B2B-002-03`: Build WholesalePricingTierCard in PDP showing interactive tier buttons (Standard MOQ vs 5× Bulk Tier) fully implemented and verified
- [ ] `AYU-B2B-002-04`: Enforce strict cart quantity step intervals matching minimum order quantities fully implemented and verified
- [ ] `AYU-B2B-002-05`: Write unit tests verifying calculation precision and rounding according to Indian accounting standards fully implemented and verified
- [ ] `AYU-B2B-002-06`: Verify pricing tier outputs against prototype reference benchmarks (e.g. Ashwagandha 50 units ₹349; 250 units ₹321) fully implemented and verified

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
