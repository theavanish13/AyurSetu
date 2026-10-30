# AYU-ADM-008 – Financial Ledger & Payout Approval Desk

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Finance desk in apps/admin/src/features/finance/  

---

## 1. Executive Summary & Objective

Build the financial settlement workspace allowing finance officers to review T+3 payout batches and approve disbursements.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-005`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-008-01` | Implement PayoutBatchTable showing pending seller disbursements, commission deductions, and GST | `FRONTEND` | Implementation, interface wiring, and validation of implement payoutbatchtable showing pending seller disbursements, commission deductions, and gst. |
| `AYU-ADM-008-02` | Display seller bank account verification status (Penny-drop test confirmed) | `FRONTEND` | Implementation, interface wiring, and validation of display seller bank account verification status (penny-drop test confirmed). |
| `AYU-ADM-008-03` | Implement ApproveBatchDisbursement button triggering bulk bank payout API execution | `FRONTEND` | Implementation, interface wiring, and validation of implement approvebatchdisbursement button triggering bulk bank payout api execution. |
| `AYU-ADM-008-04` | Generate consolidated daily settlement report (CSV/PDF) for accounting records | `BACKEND` | Implementation, interface wiring, and validation of generate consolidated daily settlement report (csv/pdf) for accounting records. |
| `AYU-ADM-008-05` | Write tests verifying payout approval validation and batch generation | `TESTING` | Implementation, interface wiring, and validation of write tests verifying payout approval validation and batch generation. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-008-01`: Implement PayoutBatchTable showing pending seller disbursements, commission deductions, and GST
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement payoutbatchtable showing pending seller disbursements, commission deductions, and gst within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-008-02`: Display seller bank account verification status (Penny-drop test confirmed)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display seller bank account verification status (penny-drop test confirmed) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-008-03`: Implement ApproveBatchDisbursement button triggering bulk bank payout API execution
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement approvebatchdisbursement button triggering bulk bank payout api execution within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-008-04`: Generate consolidated daily settlement report (CSV/PDF) for accounting records
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate consolidated daily settlement report (csv/pdf) for accounting records within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-008-05`: Write tests verifying payout approval validation and batch generation
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying payout approval validation and batch generation within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/finance/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Finance officers can review and authorize daily settlement payouts
- [ ] Bank payout batches generated with exact commission and tax deductions
- [ ] `AYU-ADM-008-01`: Implement PayoutBatchTable showing pending seller disbursements, commission deductions, and GST fully implemented and verified
- [ ] `AYU-ADM-008-02`: Display seller bank account verification status (Penny-drop test confirmed) fully implemented and verified
- [ ] `AYU-ADM-008-03`: Implement ApproveBatchDisbursement button triggering bulk bank payout API execution fully implemented and verified
- [ ] `AYU-ADM-008-04`: Generate consolidated daily settlement report (CSV/PDF) for accounting records fully implemented and verified
- [ ] `AYU-ADM-008-05`: Write tests verifying payout approval validation and batch generation fully implemented and verified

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
