# AYU-B2B-009 – B2B Wholesale & RFQ E2E Integration Testing Suite

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-009`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** B2B tests in apps/api/test/b2b.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write comprehensive automated test suites verifying wholesale gating, 5× MOQ discounts, RFQ bidding, and PO issuance.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-001`
* `AYU-B2B-007`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-009-01` | Write test verifying that retail users cannot access wholesale catalogue discounts | `TESTING` | Implementation, interface wiring, and validation of write test verifying that retail users cannot access wholesale catalogue discounts. |
| `AYU-B2B-009-02` | Write test asserting 5× MOQ bulk pricing applies exact 8% discount to base wholesale rate | `TESTING` | Implementation, interface wiring, and validation of write test asserting 5× moq bulk pricing applies exact 8% discount to base wholesale rate. |
| `AYU-B2B-009-03` | Write test walking RFQ through creation, supplier quote submission, comparison, and PO generation | `TESTING` | Implementation, interface wiring, and validation of write test walking rfq through creation, supplier quote submission, comparison, and po generation. |
| `AYU-B2B-009-04` | Write test verifying that production milestones require lab COA before dispatch | `TESTING` | Implementation, interface wiring, and validation of write test verifying that production milestones require lab coa before dispatch. |
| `AYU-B2B-009-05` | Achieve >85% code coverage across B2B and RFQ domain modules | `TESTING` | Implementation, interface wiring, and validation of achieve >85% code coverage across b2b and rfq domain modules. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-009-01`: Write test verifying that retail users cannot access wholesale catalogue discounts
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that retail users cannot access wholesale catalogue discounts within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-009-02`: Write test asserting 5× MOQ bulk pricing applies exact 8% discount to base wholesale rate
- **Area:** `TESTING`
- **Objective:** Implement and verify write test asserting 5× moq bulk pricing applies exact 8% discount to base wholesale rate within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-009-03`: Write test walking RFQ through creation, supplier quote submission, comparison, and PO generation
- **Area:** `TESTING`
- **Objective:** Implement and verify write test walking rfq through creation, supplier quote submission, comparison, and po generation within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-009-04`: Write test verifying that production milestones require lab COA before dispatch
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that production milestones require lab coa before dispatch within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-009-05`: Achieve >85% code coverage across B2B and RFQ domain modules
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >85% code coverage across b2b and rfq domain modules within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/b2b.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Complete B2B lifecycle validated by automated integration tests
- [ ] Pricing formulas and access gating verified against regressions
- [ ] `AYU-B2B-009-01`: Write test verifying that retail users cannot access wholesale catalogue discounts fully implemented and verified
- [ ] `AYU-B2B-009-02`: Write test asserting 5× MOQ bulk pricing applies exact 8% discount to base wholesale rate fully implemented and verified
- [ ] `AYU-B2B-009-03`: Write test walking RFQ through creation, supplier quote submission, comparison, and PO generation fully implemented and verified
- [ ] `AYU-B2B-009-04`: Write test verifying that production milestones require lab COA before dispatch fully implemented and verified
- [ ] `AYU-B2B-009-05`: Achieve >85% code coverage across B2B and RFQ domain modules fully implemented and verified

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
