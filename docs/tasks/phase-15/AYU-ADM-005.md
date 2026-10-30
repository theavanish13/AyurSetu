# AYU-ADM-005 – Product Moderation & Compliance Desk UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Moderation desk in apps/admin/src/features/moderation/  

---

## 1. Executive Summary & Objective

Build the comprehensive compliance inspection desk for auditing SKU formulations, Latin binomials, and Schedule E1 flags.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-003`
* `AYU-CAT-006`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-005-01` | Implement ProductModerationQueue displaying unapproved submissions ordered by submission date | `FRONTEND` | Implementation, interface wiring, and validation of implement productmoderationqueue displaying unapproved submissions ordered by submission date. |
| `AYU-ADM-005-02` | Display ScheduleE1Flag banner prominently highlighting restricted botanical or mineral ingredients | `FRONTEND` | Implementation, interface wiring, and validation of display schedulee1flag banner prominently highlighting restricted botanical or mineral ingredients. |
| `AYU-ADM-005-03` | Implement split-screen formulation review comparing submitted ingredients to Pharmacopeia standards | `FRONTEND` | Implementation, interface wiring, and validation of implement split-screen formulation review comparing submitted ingredients to pharmacopeia standards. |
| `AYU-ADM-005-04` | Build label artwork zoom viewer checking mandatory Rule 161 font sizes and warning text | `FRONTEND` | Implementation, interface wiring, and validation of build label artwork zoom viewer checking mandatory rule 161 font sizes and warning text. |
| `AYU-ADM-005-05` | Implement Approve & Reject action dialogs with pre-formatted statutory rejection memo templates | `FRONTEND` | Implementation, interface wiring, and validation of implement approve & reject action dialogs with pre-formatted statutory rejection memo templates. |
| `AYU-ADM-005-06` | Write Playwright tests verifying moderation desk inspection and decision actions | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying moderation desk inspection and decision actions. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-005-01`: Implement ProductModerationQueue displaying unapproved submissions ordered by submission date
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement productmoderationqueue displaying unapproved submissions ordered by submission date within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-005-02`: Display ScheduleE1Flag banner prominently highlighting restricted botanical or mineral ingredients
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display schedulee1flag banner prominently highlighting restricted botanical or mineral ingredients within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-005-03`: Implement split-screen formulation review comparing submitted ingredients to Pharmacopeia standards
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement split-screen formulation review comparing submitted ingredients to pharmacopeia standards within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-005-04`: Build label artwork zoom viewer checking mandatory Rule 161 font sizes and warning text
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build label artwork zoom viewer checking mandatory rule 161 font sizes and warning text within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-005-05`: Implement Approve & Reject action dialogs with pre-formatted statutory rejection memo templates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement approve & reject action dialogs with pre-formatted statutory rejection memo templates within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-005-06`: Write Playwright tests verifying moderation desk inspection and decision actions
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying moderation desk inspection and decision actions within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/moderation/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Compliance officers can inspect ingredients, Schedule E1 flags, and label artwork side-by-side
- [ ] Decisions enforce Level 4 verification clearance
- [ ] `AYU-ADM-005-01`: Implement ProductModerationQueue displaying unapproved submissions ordered by submission date fully implemented and verified
- [ ] `AYU-ADM-005-02`: Display ScheduleE1Flag banner prominently highlighting restricted botanical or mineral ingredients fully implemented and verified
- [ ] `AYU-ADM-005-03`: Implement split-screen formulation review comparing submitted ingredients to Pharmacopeia standards fully implemented and verified
- [ ] `AYU-ADM-005-04`: Build label artwork zoom viewer checking mandatory Rule 161 font sizes and warning text fully implemented and verified
- [ ] `AYU-ADM-005-05`: Implement Approve & Reject action dialogs with pre-formatted statutory rejection memo templates fully implemented and verified
- [ ] `AYU-ADM-005-06`: Write Playwright tests verifying moderation desk inspection and decision actions fully implemented and verified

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
