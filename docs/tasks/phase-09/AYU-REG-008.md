# AYU-REG-008 – Statutory Dossier Preparation & Review Pipeline

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Dossier pipeline in apps/admin/src/features/regulatory/  

---

## 1. Executive Summary & Objective

Build the collaborative workspace for compiling Form 24D/25D dossiers, facility SOPs, and technical documents.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-DOC-002`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-008-01` | Implement dossier checklist generator based on service code and state SLA requirements | `BACKEND` | Implementation, interface wiring, and validation of implement dossier checklist generator based on service code and state sla requirements. |
| `AYU-REG-008-02` | Implement consultant dossier draft editor with rich text notes and document attachments | `FRONTEND` | Implementation, interface wiring, and validation of implement consultant dossier draft editor with rich text notes and document attachments. |
| `AYU-REG-008-03` | Provide client document request drawer allowing consultants to request specific missing proofs | `FRONTEND` | Implementation, interface wiring, and validation of provide client document request drawer allowing consultants to request specific missing proofs. |
| `AYU-REG-008-04` | Implement official government submission logging (Ack No, submission date, portal receipt) advancing to SUBMITTED | `BACKEND` | Implementation, interface wiring, and validation of implement official government submission logging (ack no, submission date, portal receipt) advancing to submitted. |
| `AYU-REG-008-05` | Write tests validating dossier completeness check before submission is permitted | `TESTING` | Implementation, interface wiring, and validation of write tests validating dossier completeness check before submission is permitted. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-008-01`: Implement dossier checklist generator based on service code and state SLA requirements
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement dossier checklist generator based on service code and state sla requirements within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-008-02`: Implement consultant dossier draft editor with rich text notes and document attachments
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement consultant dossier draft editor with rich text notes and document attachments within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-008-03`: Provide client document request drawer allowing consultants to request specific missing proofs
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide client document request drawer allowing consultants to request specific missing proofs within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-008-04`: Implement official government submission logging (Ack No, submission date, portal receipt) advancing to SUBMITTED
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement official government submission logging (ack no, submission date, portal receipt) advancing to submitted within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-008-05`: Write tests validating dossier completeness check before submission is permitted
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating dossier completeness check before submission is permitted within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Consultants can compile complete statutory dossiers with attached verified documents
- [ ] Government filing acknowledgment details recorded before advancing to SUBMITTED
- [ ] `AYU-REG-008-01`: Implement dossier checklist generator based on service code and state SLA requirements fully implemented and verified
- [ ] `AYU-REG-008-02`: Implement consultant dossier draft editor with rich text notes and document attachments fully implemented and verified
- [ ] `AYU-REG-008-03`: Provide client document request drawer allowing consultants to request specific missing proofs fully implemented and verified
- [ ] `AYU-REG-008-04`: Implement official government submission logging (Ack No, submission date, portal receipt) advancing to SUBMITTED fully implemented and verified
- [ ] `AYU-REG-008-05`: Write tests validating dossier completeness check before submission is permitted fully implemented and verified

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
