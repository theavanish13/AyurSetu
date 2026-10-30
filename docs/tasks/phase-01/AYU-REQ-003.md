# AYU-REQ-003 – PRD – B2B & B2C Marketplace Platform Domain

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-003`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Marketplace Domain PRD in docs/requirements/prd-marketplace.md  

---

## 1. Executive Summary & Objective

Document comprehensive requirements for the multi-tier AYUSH marketplace covering seller onboarding, catalog verification, retail commerce, B2B wholesale, and RFQ workflows.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-001`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-003-01` | Specify Manufacturer, Brand Owner, and Distributor onboarding and credential vetting requirements | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify manufacturer, brand owner, and distributor onboarding and credential vetting requirements. |
| `AYU-REQ-003-02` | Specify Product Catalog taxonomy (Classical formulations, proprietary patents, dosage forms: Churna, Vati, Asava, Taila) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify product catalog taxonomy (classical formulations, proprietary patents, dosage forms: churna, vati, asava, taila). |
| `AYU-REQ-003-03` | Specify Product Verification and AYUSH Verified Badge assignment criteria | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify product verification and ayush verified badge assignment criteria. |
| `AYU-REQ-003-04` | Specify Product Variant architecture (SKU, packaging, unit sizes, batch lot numbers) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify product variant architecture (sku, packaging, unit sizes, batch lot numbers). |
| `AYU-REQ-003-05` | Specify B2C Retail Discovery: Faceted search, filtering by dosha/indication, PDP, cart, customer checkout | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify b2c retail discovery: faceted search, filtering by dosha/indication, pdp, cart, customer checkout. |
| `AYU-REQ-003-06` | Specify B2B Wholesale Commerce: Tiered volume pricing brackets and Minimum Order Quantity (MOQ) rules | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify b2b wholesale commerce: tiered volume pricing brackets and minimum order quantity (moq) rules. |
| `AYU-REQ-003-07` | Specify Request for Quotation (RFQ) generation, batch specification, and multi-supplier broadcasting | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify request for quotation (rfq) generation, batch specification, and multi-supplier broadcasting. |
| `AYU-REQ-003-08` | Specify Supplier Quotation bidding, counter-offers, comparison matrix, and Purchase Order (PO) conversion | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify supplier quotation bidding, counter-offers, comparison matrix, and purchase order (po) conversion. |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-003-01`: Specify Manufacturer, Brand Owner, and Distributor onboarding and credential vetting requirements
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify manufacturer, brand owner, and distributor onboarding and credential vetting requirements within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-02`: Specify Product Catalog taxonomy (Classical formulations, proprietary patents, dosage forms: Churna, Vati, Asava, Taila)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify product catalog taxonomy (classical formulations, proprietary patents, dosage forms: churna, vati, asava, taila) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-03`: Specify Product Verification and AYUSH Verified Badge assignment criteria
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify product verification and ayush verified badge assignment criteria within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-04`: Specify Product Variant architecture (SKU, packaging, unit sizes, batch lot numbers)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify product variant architecture (sku, packaging, unit sizes, batch lot numbers) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-05`: Specify B2C Retail Discovery: Faceted search, filtering by dosha/indication, PDP, cart, customer checkout
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify b2c retail discovery: faceted search, filtering by dosha/indication, pdp, cart, customer checkout within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-06`: Specify B2B Wholesale Commerce: Tiered volume pricing brackets and Minimum Order Quantity (MOQ) rules
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify b2b wholesale commerce: tiered volume pricing brackets and minimum order quantity (moq) rules within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-07`: Specify Request for Quotation (RFQ) generation, batch specification, and multi-supplier broadcasting
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify request for quotation (rfq) generation, batch specification, and multi-supplier broadcasting within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-003-08`: Specify Supplier Quotation bidding, counter-offers, comparison matrix, and Purchase Order (PO) conversion
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify supplier quotation bidding, counter-offers, comparison matrix, and purchase order (po) conversion within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `PRD`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] B2C and B2B workflows clearly differentiated with distinct pricing and checkout paths
- [x] RFQ and supplier quotation lifecycle documented from broadcast to PO acceptance
- [x] AYUSH product attribution documented (botanical ingredients, classical text citations)
- [x] `AYU-REQ-003-01`: Specify Manufacturer, Brand Owner, and Distributor onboarding and credential vetting requirements fully implemented and verified
- [x] `AYU-REQ-003-02`: Specify Product Catalog taxonomy (Classical formulations, proprietary patents, dosage forms: Churna, Vati, Asava, Taila) fully implemented and verified
- [x] `AYU-REQ-003-03`: Specify Product Verification and AYUSH Verified Badge assignment criteria fully implemented and verified
- [x] `AYU-REQ-003-04`: Specify Product Variant architecture (SKU, packaging, unit sizes, batch lot numbers) fully implemented and verified
- [x] `AYU-REQ-003-05`: Specify B2C Retail Discovery: Faceted search, filtering by dosha/indication, PDP, cart, customer checkout fully implemented and verified
- [x] `AYU-REQ-003-06`: Specify B2B Wholesale Commerce: Tiered volume pricing brackets and Minimum Order Quantity (MOQ) rules fully implemented and verified
- [x] `AYU-REQ-003-07`: Specify Request for Quotation (RFQ) generation, batch specification, and multi-supplier broadcasting fully implemented and verified
- [x] `AYU-REQ-003-08`: Specify Supplier Quotation bidding, counter-offers, comparison matrix, and Purchase Order (PO) conversion fully implemented and verified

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
