# AYU-ORD-001 – Order State Machine & Fulfillment Lifecycle Service

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Order service in apps/api/src/modules/orders/  

---

## 1. Executive Summary & Objective

Implement the 5-stage order fulfillment state machine (ORDER_PLACED -> PACKED -> COURIER -> IN_TRANSIT -> DELIVERED) from the prototype.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-007`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-001-01` | Codify OrderStatus enum: PENDING_PAYMENT, ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED, CANCELLED, REFUNDED | `BACKEND` | Implementation, interface wiring, and validation of codify orderstatus enum: pending_payment, order_placed, packed, courier, in_transit, delivered, cancelled, refunded. |
| `AYU-ORD-001-02` | Implement OrderStateMachine enforcing valid forward transitions and logging state change events | `BACKEND` | Implementation, interface wiring, and validation of implement orderstatemachine enforcing valid forward transitions and logging state change events. |
| `AYU-ORD-001-03` | Implement batch number allocation upon order advancing to PACKED stage | `BACKEND` | Implementation, interface wiring, and validation of implement batch number allocation upon order advancing to packed stage. |
| `AYU-ORD-001-04` | Automatically trigger stock deduction and cart clearing upon successful payment transition | `BACKEND` | Implementation, interface wiring, and validation of automatically trigger stock deduction and cart clearing upon successful payment transition. |
| `AYU-ORD-001-05` | Write unit tests verifying legal transitions and rejection of invalid jumps | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying legal transitions and rejection of invalid jumps. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-001-01`: Codify OrderStatus enum: PENDING_PAYMENT, ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED, CANCELLED, REFUNDED
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify orderstatus enum: pending_payment, order_placed, packed, courier, in_transit, delivered, cancelled, refunded within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-001-02`: Implement OrderStateMachine enforcing valid forward transitions and logging state change events
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement orderstatemachine enforcing valid forward transitions and logging state change events within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-001-03`: Implement batch number allocation upon order advancing to PACKED stage
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement batch number allocation upon order advancing to packed stage within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-001-04`: Automatically trigger stock deduction and cart clearing upon successful payment transition
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically trigger stock deduction and cart clearing upon successful payment transition within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-001-05`: Write unit tests verifying legal transitions and rejection of invalid jumps
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying legal transitions and rejection of invalid jumps within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/orders/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Order fulfillment advances strictly through the 5 standardized stages
- [ ] Batch numbers allocated and inventory permanently deducted upon payment
- [ ] `AYU-ORD-001-01`: Codify OrderStatus enum: PENDING_PAYMENT, ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED, CANCELLED, REFUNDED fully implemented and verified
- [ ] `AYU-ORD-001-02`: Implement OrderStateMachine enforcing valid forward transitions and logging state change events fully implemented and verified
- [ ] `AYU-ORD-001-03`: Implement batch number allocation upon order advancing to PACKED stage fully implemented and verified
- [ ] `AYU-ORD-001-04`: Automatically trigger stock deduction and cart clearing upon successful payment transition fully implemented and verified
- [ ] `AYU-ORD-001-05`: Write unit tests verifying legal transitions and rejection of invalid jumps fully implemented and verified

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
