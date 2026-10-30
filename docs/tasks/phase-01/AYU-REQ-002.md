# AYU-REQ-002 – PRD – Regulatory Consultancy Platform Domain

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-002`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Regulatory Domain PRD in docs/requirements/prd-regulatory.md  

---

## 1. Executive Summary & Objective

Document detailed business and functional requirements for the Regulatory Consultancy platform covering licensing, classification, GMP, export documentation, and case management.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-001`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-002-01` | Specify requirements for AYUSH Manufacturing Licence Assistance (Form 24D / 25D, premise requirements, Schedule T compliance) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for ayush manufacturing licence assistance (form 24d / 25d, premise requirements, schedule t compliance). |
| `AYU-REQ-002-02` | Specify requirements for Loan Licence Assistance (Form 25E, parent manufacturer agreement validation) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for loan licence assistance (form 25e, parent manufacturer agreement validation). |
| `AYU-REQ-002-03` | Specify requirements for Formulation Classification (Classical vs Patent/Proprietary Ayurvedic medicines) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for formulation classification (classical vs patent/proprietary ayurvedic medicines). |
| `AYU-REQ-002-04` | Specify requirements for Label & Claims Review under Drugs and Magic Remedies Act & AYUSH Rules | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for label & claims review under drugs and magic remedies act & ayush rules. |
| `AYU-REQ-002-05` | Specify requirements for Schedule T GMP Compliance audit and deficiency reporting | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for schedule t gmp compliance audit and deficiency reporting. |
| `AYU-REQ-002-06` | Specify requirements for Export Documentation (Certificate of Pharmaceutical Product - COPP, Free Sale Certificate - FSC) | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for export documentation (certificate of pharmaceutical product - copp, free sale certificate - fsc). |
| `AYU-REQ-002-07` | Specify requirements for Consultant Assignment, workload balancing, and advisory interaction workspace | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for consultant assignment, workload balancing, and advisory interaction workspace. |
| `AYU-REQ-002-08` | Specify requirements for Regulatory Quotation generation, fee estimation, and client milestone approvals | `DOCUMENTATION` | Implementation, interface wiring, and validation of specify requirements for regulatory quotation generation, fee estimation, and client milestone approvals. |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-002-01`: Specify requirements for AYUSH Manufacturing Licence Assistance (Form 24D / 25D, premise requirements, Schedule T compliance)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for ayush manufacturing licence assistance (form 24d / 25d, premise requirements, schedule t compliance) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-02`: Specify requirements for Loan Licence Assistance (Form 25E, parent manufacturer agreement validation)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for loan licence assistance (form 25e, parent manufacturer agreement validation) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-03`: Specify requirements for Formulation Classification (Classical vs Patent/Proprietary Ayurvedic medicines)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for formulation classification (classical vs patent/proprietary ayurvedic medicines) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-04`: Specify requirements for Label & Claims Review under Drugs and Magic Remedies Act & AYUSH Rules
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for label & claims review under drugs and magic remedies act & ayush rules within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-05`: Specify requirements for Schedule T GMP Compliance audit and deficiency reporting
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for schedule t gmp compliance audit and deficiency reporting within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-06`: Specify requirements for Export Documentation (Certificate of Pharmaceutical Product - COPP, Free Sale Certificate - FSC)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for export documentation (certificate of pharmaceutical product - copp, free sale certificate - fsc) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-07`: Specify requirements for Consultant Assignment, workload balancing, and advisory interaction workspace
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for consultant assignment, workload balancing, and advisory interaction workspace within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-002-08`: Specify requirements for Regulatory Quotation generation, fee estimation, and client milestone approvals
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify specify requirements for regulatory quotation generation, fee estimation, and client milestone approvals within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `PRD`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All 6 core regulatory services defined with statutory forms, prerequisites, and outputs
- [x] Consultancy case workflow mapped from client questionnaire to certificate delivery
- [x] Legal requirements under Drugs & Cosmetics Act 1940 documented
- [x] `AYU-REQ-002-01`: Specify requirements for AYUSH Manufacturing Licence Assistance (Form 24D / 25D, premise requirements, Schedule T compliance) fully implemented and verified
- [x] `AYU-REQ-002-02`: Specify requirements for Loan Licence Assistance (Form 25E, parent manufacturer agreement validation) fully implemented and verified
- [x] `AYU-REQ-002-03`: Specify requirements for Formulation Classification (Classical vs Patent/Proprietary Ayurvedic medicines) fully implemented and verified
- [x] `AYU-REQ-002-04`: Specify requirements for Label & Claims Review under Drugs and Magic Remedies Act & AYUSH Rules fully implemented and verified
- [x] `AYU-REQ-002-05`: Specify requirements for Schedule T GMP Compliance audit and deficiency reporting fully implemented and verified
- [x] `AYU-REQ-002-06`: Specify requirements for Export Documentation (Certificate of Pharmaceutical Product - COPP, Free Sale Certificate - FSC) fully implemented and verified
- [x] `AYU-REQ-002-07`: Specify requirements for Consultant Assignment, workload balancing, and advisory interaction workspace fully implemented and verified
- [x] `AYU-REQ-002-08`: Specify requirements for Regulatory Quotation generation, fee estimation, and client milestone approvals fully implemented and verified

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
