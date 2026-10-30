# AYU-ORD-009 – Order & Commerce E2E Integration Testing Suite

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-009`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Order tests in apps/api/test/orders.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write end-to-end integration test suites verifying checkout, payment authorization, webhook reconciliation, and fulfillment.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`
* `AYU-ORD-008`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-009-01` | Write test simulating full order lifecycle from cart checkout through payment, packing, and delivery | `TESTING` | Implementation, interface wiring, and validation of write test simulating full order lifecycle from cart checkout through payment, packing, and delivery. |
| `AYU-ORD-009-02` | Write test verifying HMAC signature verification and payment capture | `TESTING` | Implementation, interface wiring, and validation of write test verifying hmac signature verification and payment capture. |
| `AYU-ORD-009-03` | Write test simulating network drop and verifying BullMQ reconciliation cron marks order paid | `TESTING` | Implementation, interface wiring, and validation of write test simulating network drop and verifying bullmq reconciliation cron marks order paid. |
| `AYU-ORD-009-04` | Write test verifying seller payout calculation and T+3 batch disbursement | `TESTING` | Implementation, interface wiring, and validation of write test verifying seller payout calculation and t+3 batch disbursement. |
| `AYU-ORD-009-05` | Achieve >85% code coverage across orders, payments, and commerce modules | `TESTING` | Implementation, interface wiring, and validation of achieve >85% code coverage across orders, payments, and commerce modules. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-009-01`: Write test simulating full order lifecycle from cart checkout through payment, packing, and delivery
- **Area:** `TESTING`
- **Objective:** Implement and verify write test simulating full order lifecycle from cart checkout through payment, packing, and delivery within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-009-02`: Write test verifying HMAC signature verification and payment capture
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying hmac signature verification and payment capture within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-009-03`: Write test simulating network drop and verifying BullMQ reconciliation cron marks order paid
- **Area:** `TESTING`
- **Objective:** Implement and verify write test simulating network drop and verifying bullmq reconciliation cron marks order paid within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-009-04`: Write test verifying seller payout calculation and T+3 batch disbursement
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying seller payout calculation and t+3 batch disbursement within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-009-05`: Achieve >85% code coverage across orders, payments, and commerce modules
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >85% code coverage across orders, payments, and commerce modules within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/orders.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Complete order commerce lifecycle tested and verified
- [ ] Zero financial reconciliation errors or inventory leaks
- [ ] `AYU-ORD-009-01`: Write test simulating full order lifecycle from cart checkout through payment, packing, and delivery fully implemented and verified
- [ ] `AYU-ORD-009-02`: Write test verifying HMAC signature verification and payment capture fully implemented and verified
- [ ] `AYU-ORD-009-03`: Write test simulating network drop and verifying BullMQ reconciliation cron marks order paid fully implemented and verified
- [ ] `AYU-ORD-009-04`: Write test verifying seller payout calculation and T+3 batch disbursement fully implemented and verified
- [ ] `AYU-ORD-009-05`: Achieve >85% code coverage across orders, payments, and commerce modules fully implemented and verified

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
