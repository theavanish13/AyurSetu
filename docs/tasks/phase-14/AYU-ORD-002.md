# AYU-ORD-002 – Razorpay Payment Gateway Integration & Signature Verification

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Payment module in apps/api/src/modules/payments/  

---

## 1. Executive Summary & Objective

Implement Razorpay payment order creation, client SDK checkout integration, and HMAC-SHA256 signature verification.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-002-01` | Implement RazorpayService wrapping Razorpay Node SDK with API key and secret | `BACKEND` | Implementation, interface wiring, and validation of implement razorpayservice wrapping razorpay node sdk with api key and secret. |
| `AYU-ORD-002-02` | Implement POST /orders/create-intent creating Razorpay order with amount in paise, currency INR, and receipt ID | `BACKEND` | Implementation, interface wiring, and validation of implement post /orders/create-intent creating razorpay order with amount in paise, currency inr, and receipt id. |
| `AYU-ORD-002-03` | Integrate Razorpay Checkout modal in apps/web supporting UPI, Cards, NetBanking, and Wallets | `FRONTEND` | Implementation, interface wiring, and validation of integrate razorpay checkout modal in apps/web supporting upi, cards, netbanking, and wallets. |
| `AYU-ORD-002-04` | Implement POST /orders/verify-payment verifying crypto HMAC-SHA256 signature matching secret | `BACKEND` | Implementation, interface wiring, and validation of implement post /orders/verify-payment verifying crypto hmac-sha256 signature matching secret. |
| `AYU-ORD-002-05` | Persist Payment record and transition order to ORDER_PLACED upon valid signature | `BACKEND` | Implementation, interface wiring, and validation of persist payment record and transition order to order_placed upon valid signature. |
| `AYU-ORD-002-06` | Write unit tests asserting that tampered signatures are rejected with 400 Bad Request | `TESTING` | Implementation, interface wiring, and validation of write unit tests asserting that tampered signatures are rejected with 400 bad request. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-002-01`: Implement RazorpayService wrapping Razorpay Node SDK with API key and secret
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement razorpayservice wrapping razorpay node sdk with api key and secret within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-002-02`: Implement POST /orders/create-intent creating Razorpay order with amount in paise, currency INR, and receipt ID
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /orders/create-intent creating razorpay order with amount in paise, currency inr, and receipt id within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-002-03`: Integrate Razorpay Checkout modal in apps/web supporting UPI, Cards, NetBanking, and Wallets
- **Area:** `FRONTEND`
- **Objective:** Implement and verify integrate razorpay checkout modal in apps/web supporting upi, cards, netbanking, and wallets within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-002-04`: Implement POST /orders/verify-payment verifying crypto HMAC-SHA256 signature matching secret
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /orders/verify-payment verifying crypto hmac-sha256 signature matching secret within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-002-05`: Persist Payment record and transition order to ORDER_PLACED upon valid signature
- **Area:** `BACKEND`
- **Objective:** Implement and verify persist payment record and transition order to order_placed upon valid signature within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-002-06`: Write unit tests asserting that tampered signatures are rejected with 400 Bad Request
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests asserting that tampered signatures are rejected with 400 bad request within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/payments/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Razorpay checkout modal opens smoothly and completes payment
- [ ] Cryptographic signature verification blocks fraudulent payment attempts
- [ ] `AYU-ORD-002-01`: Implement RazorpayService wrapping Razorpay Node SDK with API key and secret fully implemented and verified
- [ ] `AYU-ORD-002-02`: Implement POST /orders/create-intent creating Razorpay order with amount in paise, currency INR, and receipt ID fully implemented and verified
- [ ] `AYU-ORD-002-03`: Integrate Razorpay Checkout modal in apps/web supporting UPI, Cards, NetBanking, and Wallets fully implemented and verified
- [ ] `AYU-ORD-002-04`: Implement POST /orders/verify-payment verifying crypto HMAC-SHA256 signature matching secret fully implemented and verified
- [ ] `AYU-ORD-002-05`: Persist Payment record and transition order to ORDER_PLACED upon valid signature fully implemented and verified
- [ ] `AYU-ORD-002-06`: Write unit tests asserting that tampered signatures are rejected with 400 Bad Request fully implemented and verified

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
