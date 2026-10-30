# AYU-REQ-008 – Functional Requirements – Regulatory Consultancy Domain

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-008`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Regulatory Functional Requirements Catalogue in docs/requirements/fr-regulatory.md  

---

## 1. Executive Summary & Objective

Catalog atomic, testable functional requirements with unique identifiers (FR-REG-001 to FR-REG-030) covering the complete regulatory consultancy lifecycle.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-002`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-008-01` | Specify FR-REG-001 through FR-REG-005: Service Catalog & Dynamic Questionnaire Generation | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-001 through fr-reg-005: service catalog & dynamic questionnaire generation. |
| `AYU-REQ-008-02` | Specify FR-REG-006 through FR-REG-010: AYUSH Formulation Classification Engine & Classical Text Citations | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-006 through fr-reg-010: ayush formulation classification engine & classical text citations. |
| `AYU-REQ-008-03` | Specify FR-REG-011 through FR-REG-015: Schedule T GMP Compliance Checklist & Deficiency Scoring | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-011 through fr-reg-015: schedule t gmp compliance checklist & deficiency scoring. |
| `AYU-REQ-008-04` | Specify FR-REG-016 through FR-REG-020: Regulatory Case State Machine & Tracking Timeline | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-016 through fr-reg-020: regulatory case state machine & tracking timeline. |
| `AYU-REQ-008-05` | Specify FR-REG-021 through FR-REG-025: Consultant Case Review Workspace, Document Tagging & Defect Issuance | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-021 through fr-reg-025: consultant case review workspace, document tagging & defect issuance. |
| `AYU-REQ-008-06` | Specify FR-REG-026 through FR-REG-030: Quotation Generation, Fee Estimation & Milestone Acceptance | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify fr-reg-026 through fr-reg-030: quotation generation, fee estimation & milestone acceptance. |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-008-01`: Specify FR-REG-001 through FR-REG-005: Service Catalog & Dynamic Questionnaire Generation
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-001 through fr-reg-005: service catalog & dynamic questionnaire generation within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-008-02`: Specify FR-REG-006 through FR-REG-010: AYUSH Formulation Classification Engine & Classical Text Citations
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-006 through fr-reg-010: ayush formulation classification engine & classical text citations within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-008-03`: Specify FR-REG-011 through FR-REG-015: Schedule T GMP Compliance Checklist & Deficiency Scoring
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-011 through fr-reg-015: schedule t gmp compliance checklist & deficiency scoring within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-008-04`: Specify FR-REG-016 through FR-REG-020: Regulatory Case State Machine & Tracking Timeline
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-016 through fr-reg-020: regulatory case state machine & tracking timeline within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-008-05`: Specify FR-REG-021 through FR-REG-025: Consultant Case Review Workspace, Document Tagging & Defect Issuance
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-021 through fr-reg-025: consultant case review workspace, document tagging & defect issuance within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-008-06`: Specify FR-REG-026 through FR-REG-030: Quotation Generation, Fee Estimation & Milestone Acceptance
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify fr-reg-026 through fr-reg-030: quotation generation, fee estimation & milestone acceptance within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/requirements/fr-regulatory.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Each functional requirement is uniquely numbered, atomic, and testable
- [x] Includes input, transformation, validation, and output criteria
- [x] `AYU-REQ-008-01`: Specify FR-REG-001 through FR-REG-005: Service Catalog & Dynamic Questionnaire Generation fully implemented and verified
- [x] `AYU-REQ-008-02`: Specify FR-REG-006 through FR-REG-010: AYUSH Formulation Classification Engine & Classical Text Citations fully implemented and verified
- [x] `AYU-REQ-008-03`: Specify FR-REG-011 through FR-REG-015: Schedule T GMP Compliance Checklist & Deficiency Scoring fully implemented and verified
- [x] `AYU-REQ-008-04`: Specify FR-REG-016 through FR-REG-020: Regulatory Case State Machine & Tracking Timeline fully implemented and verified
- [x] `AYU-REQ-008-05`: Specify FR-REG-021 through FR-REG-025: Consultant Case Review Workspace, Document Tagging & Defect Issuance fully implemented and verified
- [x] `AYU-REQ-008-06`: Specify FR-REG-026 through FR-REG-030: Quotation Generation, Fee Estimation & Milestone Acceptance fully implemented and verified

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
