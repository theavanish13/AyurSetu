# AYU-ADM-007 – Order Dispute Arbitration & Mediation Workflow

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Dispute arbitration in apps/admin/src/features/disputes/  

---

## 1. Executive Summary & Objective

Implement the dispute resolution workspace for mediating returns, transit damages, and non-delivery escalations.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-007`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-007-01` | Implement DisputeQueue displaying active disputes between buyers and sellers with SLA timers | `FRONTEND` | Implementation, interface wiring, and validation of implement disputequeue displaying active disputes between buyers and sellers with sla timers. |
| `AYU-ADM-007-02` | Display buyer damage photos alongside seller packing video proofs | `FRONTEND` | Implementation, interface wiring, and validation of display buyer damage photos alongside seller packing video proofs. |
| `AYU-ADM-007-03` | Implement arbitration action: "Force Refund Buyer", "Release Funds to Seller", "Split Liability" | `BACKEND` | Implementation, interface wiring, and validation of implement arbitration action: "force refund buyer", "release funds to seller", "split liability". |
| `AYU-ADM-007-04` | Execute Razorpay refund or escrow release immediately upon arbitration decision | `BACKEND` | Implementation, interface wiring, and validation of execute razorpay refund or escrow release immediately upon arbitration decision. |
| `AYU-ADM-007-05` | Write tests validating dispute arbitration outcomes and financial ledger balance | `TESTING` | Implementation, interface wiring, and validation of write tests validating dispute arbitration outcomes and financial ledger balance. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-007-01`: Implement DisputeQueue displaying active disputes between buyers and sellers with SLA timers
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement disputequeue displaying active disputes between buyers and sellers with sla timers within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-007-02`: Display buyer damage photos alongside seller packing video proofs
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display buyer damage photos alongside seller packing video proofs within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-007-03`: Implement arbitration action: "Force Refund Buyer", "Release Funds to Seller", "Split Liability"
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement arbitration action: "force refund buyer", "release funds to seller", "split liability" within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-007-04`: Execute Razorpay refund or escrow release immediately upon arbitration decision
- **Area:** `BACKEND`
- **Objective:** Implement and verify execute razorpay refund or escrow release immediately upon arbitration decision within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-007-05`: Write tests validating dispute arbitration outcomes and financial ledger balance
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating dispute arbitration outcomes and financial ledger balance within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/disputes/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Dispute desk allows fair mediation with evidence inspection
- [ ] Decisions execute refunds or fund releases automatically
- [ ] `AYU-ADM-007-01`: Implement DisputeQueue displaying active disputes between buyers and sellers with SLA timers fully implemented and verified
- [ ] `AYU-ADM-007-02`: Display buyer damage photos alongside seller packing video proofs fully implemented and verified
- [ ] `AYU-ADM-007-03`: Implement arbitration action: "Force Refund Buyer", "Release Funds to Seller", "Split Liability" fully implemented and verified
- [ ] `AYU-ADM-007-04`: Execute Razorpay refund or escrow release immediately upon arbitration decision fully implemented and verified
- [ ] `AYU-ADM-007-05`: Write tests validating dispute arbitration outcomes and financial ledger balance fully implemented and verified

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
