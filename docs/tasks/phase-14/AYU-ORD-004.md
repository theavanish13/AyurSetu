# AYU-ORD-004 – Escrow Holding & Milestone Release Engine

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Escrow service in apps/api/src/modules/payments/escrow.service.ts  

---

## 1. Executive Summary & Objective

Implement escrow account management holding buyer funds and releasing milestone disbursements for B2B orders and regulatory cases.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-002`
* `AYU-B2B-008`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-004-01` | Implement EscrowService tracking held funds, disbursement schedules, and release triggers | `BACKEND` | Implementation, interface wiring, and validation of implement escrowservice tracking held funds, disbursement schedules, and release triggers. |
| `AYU-ORD-004-02` | Hold 30% advance for custom B2B production and release to manufacturer upon QC lab report approval | `BACKEND` | Implementation, interface wiring, and validation of hold 30% advance for custom b2b production and release to manufacturer upon qc lab report approval. |
| `AYU-ORD-004-03` | Hold remaining 70% balance and release upon confirmed delivery and warehouse receipt | `BACKEND` | Implementation, interface wiring, and validation of hold remaining 70% balance and release upon confirmed delivery and warehouse receipt. |
| `AYU-ORD-004-04` | Support administrative escrow freeze in the event of an active dispute | `BACKEND` | Implementation, interface wiring, and validation of support administrative escrow freeze in the event of an active dispute. |
| `AYU-ORD-004-05` | Write tests simulating complete milestone escrow deposit and disbursement cycle | `TESTING` | Implementation, interface wiring, and validation of write tests simulating complete milestone escrow deposit and disbursement cycle. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-004-01`: Implement EscrowService tracking held funds, disbursement schedules, and release triggers
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement escrowservice tracking held funds, disbursement schedules, and release triggers within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-004-02`: Hold 30% advance for custom B2B production and release to manufacturer upon QC lab report approval
- **Area:** `BACKEND`
- **Objective:** Implement and verify hold 30% advance for custom b2b production and release to manufacturer upon qc lab report approval within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-004-03`: Hold remaining 70% balance and release upon confirmed delivery and warehouse receipt
- **Area:** `BACKEND`
- **Objective:** Implement and verify hold remaining 70% balance and release upon confirmed delivery and warehouse receipt within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-004-04`: Support administrative escrow freeze in the event of an active dispute
- **Area:** `BACKEND`
- **Objective:** Implement and verify support administrative escrow freeze in the event of an active dispute within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-004-05`: Write tests simulating complete milestone escrow deposit and disbursement cycle
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests simulating complete milestone escrow deposit and disbursement cycle within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/payments/escrow.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Escrow engine protects buyer funds until production and delivery milestones are verified
- [ ] Administrative freezes stop unauthorized fund disbursements during disputes
- [ ] `AYU-ORD-004-01`: Implement EscrowService tracking held funds, disbursement schedules, and release triggers fully implemented and verified
- [ ] `AYU-ORD-004-02`: Hold 30% advance for custom B2B production and release to manufacturer upon QC lab report approval fully implemented and verified
- [ ] `AYU-ORD-004-03`: Hold remaining 70% balance and release upon confirmed delivery and warehouse receipt fully implemented and verified
- [ ] `AYU-ORD-004-04`: Support administrative escrow freeze in the event of an active dispute fully implemented and verified
- [ ] `AYU-ORD-004-05`: Write tests simulating complete milestone escrow deposit and disbursement cycle fully implemented and verified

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
