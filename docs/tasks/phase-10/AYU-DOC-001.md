# AYU-DOC-001 – Document Vault Model & Metadata Schema

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Document module in apps/api/src/modules/documents/  

---

## 1. Executive Summary & Objective

Implement database models and metadata schemas for categorizing regulatory documents, licenses, lab reports, and address proofs.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-004`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-001-01` | Define DocumentCategory enum (PAN_CARD, ADDRESS_PROOF, FORM_25D, FORM_25E, GMP_CERTIFICATE, COA_REPORT, LABEL_ARTWORK) | `BACKEND` | Implementation, interface wiring, and validation of define documentcategory enum (pan_card, address_proof, form_25d, form_25e, gmp_certificate, coa_report, label_artwork). |
| `AYU-DOC-001-02` | Implement DocumentService.createEntry recording organizationId, category, title, and initial status: PENDING | `BACKEND` | Implementation, interface wiring, and validation of implement documentservice.createentry recording organizationid, category, title, and initial status: pending. |
| `AYU-DOC-001-03` | Implement DocumentVersion model tracking versionNumber (v1, v2), S3 storageKey, fileSize, and SHA-256 hash | `BACKEND` | Implementation, interface wiring, and validation of implement documentversion model tracking versionnumber (v1, v2), s3 storagekey, filesize, and sha-256 hash. |
| `AYU-DOC-001-04` | Implement soft deletion policy ensuring compliance documents are never permanently wiped | `BACKEND` | Implementation, interface wiring, and validation of implement soft deletion policy ensuring compliance documents are never permanently wiped. |
| `AYU-DOC-001-05` | Write unit tests verifying document metadata persistence and version incrementing | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying document metadata persistence and version incrementing. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-001-01`: Define DocumentCategory enum (PAN_CARD, ADDRESS_PROOF, FORM_25D, FORM_25E, GMP_CERTIFICATE, COA_REPORT, LABEL_ARTWORK)
- **Area:** `BACKEND`
- **Objective:** Implement and verify define documentcategory enum (pan_card, address_proof, form_25d, form_25e, gmp_certificate, coa_report, label_artwork) within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-001-02`: Implement DocumentService.createEntry recording organizationId, category, title, and initial status: PENDING
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement documentservice.createentry recording organizationid, category, title, and initial status: pending within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-001-03`: Implement DocumentVersion model tracking versionNumber (v1, v2), S3 storageKey, fileSize, and SHA-256 hash
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement documentversion model tracking versionnumber (v1, v2), s3 storagekey, filesize, and sha-256 hash within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-001-04`: Implement soft deletion policy ensuring compliance documents are never permanently wiped
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement soft deletion policy ensuring compliance documents are never permanently wiped within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-001-05`: Write unit tests verifying document metadata persistence and version incrementing
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying document metadata persistence and version incrementing within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/documents/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Document entries track complete version history and cryptographic hashes
- [ ] Compliance documents protected against accidental deletion
- [ ] `AYU-DOC-001-01`: Define DocumentCategory enum (PAN_CARD, ADDRESS_PROOF, FORM_25D, FORM_25E, GMP_CERTIFICATE, COA_REPORT, LABEL_ARTWORK) fully implemented and verified
- [ ] `AYU-DOC-001-02`: Implement DocumentService.createEntry recording organizationId, category, title, and initial status: PENDING fully implemented and verified
- [ ] `AYU-DOC-001-03`: Implement DocumentVersion model tracking versionNumber (v1, v2), S3 storageKey, fileSize, and SHA-256 hash fully implemented and verified
- [ ] `AYU-DOC-001-04`: Implement soft deletion policy ensuring compliance documents are never permanently wiped fully implemented and verified
- [ ] `AYU-DOC-001-05`: Write unit tests verifying document metadata persistence and version incrementing fully implemented and verified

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
