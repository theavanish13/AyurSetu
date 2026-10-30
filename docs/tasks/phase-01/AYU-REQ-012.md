# AYU-REQ-012 – Statutory AYUSH Regulatory Compliance Specifications

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-012`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** AYUSH Regulatory Compliance Specification in docs/requirements/ayush-statutory-compliance.md  

---

## 1. Executive Summary & Objective

Codify statutory compliance requirements under the Drugs and Cosmetics Act (1940), Drugs and Cosmetics Rules (1945), Schedule T GMP, and Schedule E1 poison declarations.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-002`
* `AYU-REQ-003`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-012-01` | Document statutory requirements for Ayurvedic Formulations under Section 3(a) & 3(h) of Drugs & Cosmetics Act | `DOCUMENTATION` | Implementation, interface wiring, and validation of document statutory requirements for ayurvedic formulations under section 3(a) & 3(h) of drugs & cosmetics act. |
| `AYU-REQ-012-02` | Document Schedule T GMP compliance mandates for factory premises, water quality, and batch testing | `DOCUMENTATION` | Implementation, interface wiring, and validation of document schedule t gmp compliance mandates for factory premises, water quality, and batch testing. |
| `AYU-REQ-012-03` | Document Schedule E1 poisonous substance labelling disclosure mandates (caution symbols, dosage caps) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document schedule e1 poisonous substance labelling disclosure mandates (caution symbols, dosage caps). |
| `AYU-REQ-012-04` | Document Ayurvedic Pharmacopoeia of India (API) standards for raw botanical identification | `DOCUMENTATION` | Implementation, interface wiring, and validation of document ayurvedic pharmacopoeia of india (api) standards for raw botanical identification. |
| `AYU-REQ-012-05` | Document Export certification standards (WHO-GMP, COPP, Free Sale Certificate) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document export certification standards (who-gmp, copp, free sale certificate). |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-012-01`: Document statutory requirements for Ayurvedic Formulations under Section 3(a) & 3(h) of Drugs & Cosmetics Act
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document statutory requirements for ayurvedic formulations under section 3(a) & 3(h) of drugs & cosmetics act within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-012-02`: Document Schedule T GMP compliance mandates for factory premises, water quality, and batch testing
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document schedule t gmp compliance mandates for factory premises, water quality, and batch testing within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-012-03`: Document Schedule E1 poisonous substance labelling disclosure mandates (caution symbols, dosage caps)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document schedule e1 poisonous substance labelling disclosure mandates (caution symbols, dosage caps) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-012-04`: Document Ayurvedic Pharmacopoeia of India (API) standards for raw botanical identification
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document ayurvedic pharmacopoeia of india (api) standards for raw botanical identification within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-012-05`: Document Export certification standards (WHO-GMP, COPP, Free Sale Certificate)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document export certification standards (who-gmp, copp, free sale certificate) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/requirements/ayush-statutory-compliance.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Statutory legal touchpoints accurately cited and documented
- [x] Provides actionable validation rules for software enforcement
- [x] `AYU-REQ-012-01`: Document statutory requirements for Ayurvedic Formulations under Section 3(a) & 3(h) of Drugs & Cosmetics Act fully implemented and verified
- [x] `AYU-REQ-012-02`: Document Schedule T GMP compliance mandates for factory premises, water quality, and batch testing fully implemented and verified
- [x] `AYU-REQ-012-03`: Document Schedule E1 poisonous substance labelling disclosure mandates (caution symbols, dosage caps) fully implemented and verified
- [x] `AYU-REQ-012-04`: Document Ayurvedic Pharmacopoeia of India (API) standards for raw botanical identification fully implemented and verified
- [x] `AYU-REQ-012-05`: Document Export certification standards (WHO-GMP, COPP, Free Sale Certificate) fully implemented and verified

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
