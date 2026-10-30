# AYU-ROLE-011 – B2C Retail Discovery, Comparison & Checkout Journeys

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-011`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Marketplace B2C Journeys in docs/architecture/journeys-marketplace.md  

---

## 1. Executive Summary & Objective

Map customer retail journeys for browsing 8 categories, using faceted filters, quick view, 3-way product comparison, shopping cart, checkout, and order tracking.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-011-01` | Map Catalog Browsing Journey: Category navigation, faceted filters, and live search auto-suggest | `DOCUMENTATION` | Implementation, interface wiring, and validation of map catalog browsing journey: category navigation, faceted filters, and live search auto-suggest. |
| `AYU-ROLE-011-02` | Map PDP & Comparison Journey: Multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer | `DOCUMENTATION` | Implementation, interface wiring, and validation of map pdp & comparison journey: multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer. |
| `AYU-ROLE-011-03` | Map Cart & Checkout Journey: PIN-code check, coupon application (AYUR10), payment method selection | `DOCUMENTATION` | Implementation, interface wiring, and validation of map cart & checkout journey: pin-code check, coupon application (ayur10), payment method selection. |
| `AYU-ROLE-011-04` | Map Post-Order Journey: 5-step order progress tracking, AWB courier tracking, return/invoice actions | `DOCUMENTATION` | Implementation, interface wiring, and validation of map post-order journey: 5-step order progress tracking, awb courier tracking, return/invoice actions. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-011-01`: Map Catalog Browsing Journey: Category navigation, faceted filters, and live search auto-suggest
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map catalog browsing journey: category navigation, faceted filters, and live search auto-suggest within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-011-02`: Map PDP & Comparison Journey: Multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map pdp & comparison journey: multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-011-03`: Map Cart & Checkout Journey: PIN-code check, coupon application (AYUR10), payment method selection
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map cart & checkout journey: pin-code check, coupon application (ayur10), payment method selection within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-011-04`: Map Post-Order Journey: 5-step order progress tracking, AWB courier tracking, return/invoice actions
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map post-order journey: 5-step order progress tracking, awb courier tracking, return/invoice actions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-marketplace.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Customer e-commerce journey mapped from discovery to delivery
- [x] All UI states (empty cart, out-of-stock, invalid pin code) handled
- [x] `AYU-ROLE-011-01`: Map Catalog Browsing Journey: Category navigation, faceted filters, and live search auto-suggest fully implemented and verified
- [x] `AYU-ROLE-011-02`: Map PDP & Comparison Journey: Multi-scale zoom, 4-tab specs accordion, 3-way product comparison drawer fully implemented and verified
- [x] `AYU-ROLE-011-03`: Map Cart & Checkout Journey: PIN-code check, coupon application (AYUR10), payment method selection fully implemented and verified
- [x] `AYU-ROLE-011-04`: Map Post-Order Journey: 5-step order progress tracking, AWB courier tracking, return/invoice actions fully implemented and verified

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
