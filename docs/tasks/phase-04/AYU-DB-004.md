# AYU-DB-004 – Regulatory Consultancy & Document Vault Prisma Models

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-004`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Regulatory schema additions in apps/api/prisma/schema.prisma  

---

## 1. Executive Summary & Objective

Implement Prisma models for the 6 core regulatory services, 10-stage cases, quotations, fee breakdown, and document vaults.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-003`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-004-01` | Implement RegulatoryService model (code, title, description, baseFee, govtFeeEstimate, turnaroundDays) | `DATABASE` | Implementation, interface wiring, and validation of implement regulatoryservice model (code, title, description, basefee, govtfeeestimate, turnarounddays). |
| `AYU-DB-004-02` | Implement RegulatoryApplication model (referenceNo, applicantId, organizationId, serviceId, status, intakeData) | `DATABASE` | Implementation, interface wiring, and validation of implement regulatoryapplication model (referenceno, applicantid, organizationid, serviceid, status, intakedata). |
| `AYU-DB-004-03` | Implement RegulatoryCase model with 10-stage status enum, assignedConsultantId, and SLA deadline timestamps | `DATABASE` | Implementation, interface wiring, and validation of implement regulatorycase model with 10-stage status enum, assignedconsultantid, and sla deadline timestamps. |
| `AYU-DB-004-04` | Implement CaseActivity and CaseQuotation models for audit trails, fee breakdown, and milestone payment tracking | `DATABASE` | Implementation, interface wiring, and validation of implement caseactivity and casequotation models for audit trails, fee breakdown, and milestone payment tracking. |
| `AYU-DB-004-05` | Implement Document and DocumentVersion models with S3 storage keys, mimeType, checksum, and verification status | `DATABASE` | Implementation, interface wiring, and validation of implement document and documentversion models with s3 storage keys, mimetype, checksum, and verification status. |
| `AYU-DB-004-06` | Implement DocumentAudit model tracking viewerId, action, IP address, and timestamp | `DATABASE` | Implementation, interface wiring, and validation of implement documentaudit model tracking viewerid, action, ip address, and timestamp. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-004-01`: Implement RegulatoryService model (code, title, description, baseFee, govtFeeEstimate, turnaroundDays)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement regulatoryservice model (code, title, description, basefee, govtfeeestimate, turnarounddays) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-004-02`: Implement RegulatoryApplication model (referenceNo, applicantId, organizationId, serviceId, status, intakeData)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement regulatoryapplication model (referenceno, applicantid, organizationid, serviceid, status, intakedata) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-004-03`: Implement RegulatoryCase model with 10-stage status enum, assignedConsultantId, and SLA deadline timestamps
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement regulatorycase model with 10-stage status enum, assignedconsultantid, and sla deadline timestamps within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-004-04`: Implement CaseActivity and CaseQuotation models for audit trails, fee breakdown, and milestone payment tracking
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement caseactivity and casequotation models for audit trails, fee breakdown, and milestone payment tracking within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-004-05`: Implement Document and DocumentVersion models with S3 storage keys, mimeType, checksum, and verification status
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement document and documentversion models with s3 storage keys, mimetype, checksum, and verification status within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-004-06`: Implement DocumentAudit model tracking viewerId, action, IP address, and timestamp
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement documentaudit model tracking viewerid, action, ip address, and timestamp within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/schema.prisma`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] 10-stage case lifecycle and 6 core regulatory services represented in schema
- [x] Document versioning models support immutable historical revisions
- [x] `AYU-DB-004-01`: Implement RegulatoryService model (code, title, description, baseFee, govtFeeEstimate, turnaroundDays) fully implemented and verified
- [x] `AYU-DB-004-02`: Implement RegulatoryApplication model (referenceNo, applicantId, organizationId, serviceId, status, intakeData) fully implemented and verified
- [x] `AYU-DB-004-03`: Implement RegulatoryCase model with 10-stage status enum, assignedConsultantId, and SLA deadline timestamps fully implemented and verified
- [x] `AYU-DB-004-04`: Implement CaseActivity and CaseQuotation models for audit trails, fee breakdown, and milestone payment tracking fully implemented and verified
- [x] `AYU-DB-004-05`: Implement Document and DocumentVersion models with S3 storage keys, mimeType, checksum, and verification status fully implemented and verified
- [x] `AYU-DB-004-06`: Implement DocumentAudit model tracking viewerId, action, IP address, and timestamp fully implemented and verified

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
