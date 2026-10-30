# AYU-ROLE-012 – B2B Wholesale Catalogue, RFQ & Purchase Order Journeys

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-012`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** B2B Wholesale & RFQ Journeys in docs/architecture/journeys-b2b.md  

---

## 1. Executive Summary & Objective

Map wholesale distributor journeys for accessing bulk price tiers, compiling multi-item quote lists (st.quote), supplier bidding, and converting quotes to POs.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-003`
* `AYU-ROLE-009`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-012-01` | Map Wholesale Catalog Browsing Journey: Gated access, MOQ indicators, 5× MOQ price tiers | `DOCUMENTATION` | Implementation, interface wiring, and validation of map wholesale catalog browsing journey: gated access, moq indicators, 5× moq price tiers. |
| `AYU-ROLE-012-02` | Map RFQ Creation Journey: Multi-item quote list builder, custom formulation batch specs, submission | `DOCUMENTATION` | Implementation, interface wiring, and validation of map rfq creation journey: multi-item quote list builder, custom formulation batch specs, submission. |
| `AYU-ROLE-012-03` | Map Supplier Bidding Journey: Manufacturer RFQ inbox, quotation submission with lead time and validity | `DOCUMENTATION` | Implementation, interface wiring, and validation of map supplier bidding journey: manufacturer rfq inbox, quotation submission with lead time and validity. |
| `AYU-ROLE-012-04` | Map Bid Evaluation & PO Journey: Side-by-side comparison matrix, bid acceptance, PO issuance, milestone tracking | `DOCUMENTATION` | Implementation, interface wiring, and validation of map bid evaluation & po journey: side-by-side comparison matrix, bid acceptance, po issuance, milestone tracking. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-012-01`: Map Wholesale Catalog Browsing Journey: Gated access, MOQ indicators, 5× MOQ price tiers
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map wholesale catalog browsing journey: gated access, moq indicators, 5× moq price tiers within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-012-02`: Map RFQ Creation Journey: Multi-item quote list builder, custom formulation batch specs, submission
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map rfq creation journey: multi-item quote list builder, custom formulation batch specs, submission within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-012-03`: Map Supplier Bidding Journey: Manufacturer RFQ inbox, quotation submission with lead time and validity
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map supplier bidding journey: manufacturer rfq inbox, quotation submission with lead time and validity within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-012-04`: Map Bid Evaluation & PO Journey: Side-by-side comparison matrix, bid acceptance, PO issuance, milestone tracking
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map bid evaluation & po journey: side-by-side comparison matrix, bid acceptance, po issuance, milestone tracking within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-b2b.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Complete B2B workflow mapped from wholesale discovery to batch fulfillment
- [x] MOQ and tiered volume discount logic verified
- [x] `AYU-ROLE-012-01`: Map Wholesale Catalog Browsing Journey: Gated access, MOQ indicators, 5× MOQ price tiers fully implemented and verified
- [x] `AYU-ROLE-012-02`: Map RFQ Creation Journey: Multi-item quote list builder, custom formulation batch specs, submission fully implemented and verified
- [x] `AYU-ROLE-012-03`: Map Supplier Bidding Journey: Manufacturer RFQ inbox, quotation submission with lead time and validity fully implemented and verified
- [x] `AYU-ROLE-012-04`: Map Bid Evaluation & PO Journey: Side-by-side comparison matrix, bid acceptance, PO issuance, milestone tracking fully implemented and verified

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
