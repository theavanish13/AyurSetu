# AYU-ORD-007 – Returns, Refunds & Cancellation Service

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Returns module in apps/api/src/modules/orders/returns.service.ts  

---

## 1. Executive Summary & Objective

Implement customer order cancellation before dispatch, return requests within statutory window, and automated Razorpay refunds.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`
* `AYU-ORD-002`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-007-01` | Allow 1-click customer cancellation if order status is ORDER_PLACED (prior to PACKED) | `BACKEND` | Implementation, interface wiring, and validation of allow 1-click customer cancellation if order status is order_placed (prior to packed). |
| `AYU-ORD-007-02` | Automatically initiate 100% Razorpay refund upon cancellation and restock inventory | `BACKEND` | Implementation, interface wiring, and validation of automatically initiate 100% razorpay refund upon cancellation and restock inventory. |
| `AYU-ORD-007-03` | Implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload | `FRONTEND` | Implementation, interface wiring, and validation of implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload. |
| `AYU-ORD-007-04` | Build seller return approval desk with options: "Accept Return & Refund", "Offer Replacement", "Reject Claim" | `FRONTEND` | Implementation, interface wiring, and validation of build seller return approval desk with options: "accept return & refund", "offer replacement", "reject claim". |
| `AYU-ORD-007-05` | Write tests asserting refund API execution and inventory restock behavior | `TESTING` | Implementation, interface wiring, and validation of write tests asserting refund api execution and inventory restock behavior. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-007-01`: Allow 1-click customer cancellation if order status is ORDER_PLACED (prior to PACKED)
- **Area:** `BACKEND`
- **Objective:** Implement and verify allow 1-click customer cancellation if order status is order_placed (prior to packed) within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-007-02`: Automatically initiate 100% Razorpay refund upon cancellation and restock inventory
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically initiate 100% razorpay refund upon cancellation and restock inventory within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-007-03`: Implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-007-04`: Build seller return approval desk with options: "Accept Return & Refund", "Offer Replacement", "Reject Claim"
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build seller return approval desk with options: "accept return & refund", "offer replacement", "reject claim" within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-007-05`: Write tests asserting refund API execution and inventory restock behavior
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests asserting refund api execution and inventory restock behavior within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/orders/returns.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Pre-dispatch cancellations refund customers automatically and restock inventory
- [ ] Return requests supported with photo proof uploads and merchant review
- [ ] `AYU-ORD-007-01`: Allow 1-click customer cancellation if order status is ORDER_PLACED (prior to PACKED) fully implemented and verified
- [ ] `AYU-ORD-007-02`: Automatically initiate 100% Razorpay refund upon cancellation and restock inventory fully implemented and verified
- [ ] `AYU-ORD-007-03`: Implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload fully implemented and verified
- [ ] `AYU-ORD-007-04`: Build seller return approval desk with options: "Accept Return & Refund", "Offer Replacement", "Reject Claim" fully implemented and verified
- [ ] `AYU-ORD-007-05`: Write tests asserting refund API execution and inventory restock behavior fully implemented and verified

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
