# AYU-REG-007 – Quotation Generation & Milestone Payment Processing

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Quotations module in apps/api/src/modules/regulatory/  

---

## 1. Executive Summary & Objective

Implement formal regulatory quotation generation, client authorization, and milestone fee payments.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-ORD-002`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-007-01` | Implement consultant quotation creation endpoint with line-item breakdown, GST, and terms | `BACKEND` | Implementation, interface wiring, and validation of implement consultant quotation creation endpoint with line-item breakdown, gst, and terms. |
| `AYU-REG-007-02` | Transition case status to QUOTATION_SENT upon quotation dispatch | `BACKEND` | Implementation, interface wiring, and validation of transition case status to quotation_sent upon quotation dispatch. |
| `AYU-REG-007-03` | Build quotation review modal in apps/web with "Accept Quotation & Authorise" CTA | `FRONTEND` | Implementation, interface wiring, and validation of build quotation review modal in apps/web with "accept quotation & authorise" cta. |
| `AYU-REG-007-04` | Integrate Razorpay payment gateway for milestone fee payment, transitioning case to IN_PROGRESS | `BACKEND` | Implementation, interface wiring, and validation of integrate razorpay payment gateway for milestone fee payment, transitioning case to in_progress. |
| `AYU-REG-007-05` | Generate printable PDF quotation and tax invoice upon payment confirmation | `BACKEND` | Implementation, interface wiring, and validation of generate printable pdf quotation and tax invoice upon payment confirmation. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-007-01`: Implement consultant quotation creation endpoint with line-item breakdown, GST, and terms
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement consultant quotation creation endpoint with line-item breakdown, gst, and terms within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-007-02`: Transition case status to QUOTATION_SENT upon quotation dispatch
- **Area:** `BACKEND`
- **Objective:** Implement and verify transition case status to quotation_sent upon quotation dispatch within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-007-03`: Build quotation review modal in apps/web with "Accept Quotation & Authorise" CTA
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build quotation review modal in apps/web with "accept quotation & authorise" cta within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-007-04`: Integrate Razorpay payment gateway for milestone fee payment, transitioning case to IN_PROGRESS
- **Area:** `BACKEND`
- **Objective:** Implement and verify integrate razorpay payment gateway for milestone fee payment, transitioning case to in_progress within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-007-05`: Generate printable PDF quotation and tax invoice upon payment confirmation
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate printable pdf quotation and tax invoice upon payment confirmation within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Formal quotation sent to client with transparent fee breakdown
- [ ] Client acceptance and payment advances case to IN_PROGRESS automatically
- [ ] `AYU-REG-007-01`: Implement consultant quotation creation endpoint with line-item breakdown, GST, and terms fully implemented and verified
- [ ] `AYU-REG-007-02`: Transition case status to QUOTATION_SENT upon quotation dispatch fully implemented and verified
- [ ] `AYU-REG-007-03`: Build quotation review modal in apps/web with "Accept Quotation & Authorise" CTA fully implemented and verified
- [ ] `AYU-REG-007-04`: Integrate Razorpay payment gateway for milestone fee payment, transitioning case to IN_PROGRESS fully implemented and verified
- [ ] `AYU-REG-007-05`: Generate printable PDF quotation and tax invoice upon payment confirmation fully implemented and verified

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
