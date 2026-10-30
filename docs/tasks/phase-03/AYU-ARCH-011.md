# AYU-ARCH-011 – File Storage & Media Processing Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-011`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** File Storage Architecture in docs/architecture/file-storage-architecture.md  

---

## 1. Executive Summary & Objective

Design secure object storage integration (S3 / Cloudflare R2) with presigned URLs, client-side direct uploads, virus scanning, and access control.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-006`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-011-01` | Design S3/R2 bucket topology, IAM policies, and private vs public bucket segregation | `ARCHITECTURE` | Implementation, interface wiring, and validation of design s3/r2 bucket topology, iam policies, and private vs public bucket segregation. |
| `AYU-ARCH-011-02` | Design presigned PUT URL generation pipeline for direct browser uploads with content-length restrictions | `ARCHITECTURE` | Implementation, interface wiring, and validation of design presigned put url generation pipeline for direct browser uploads with content-length restrictions. |
| `AYU-ARCH-011-03` | Design presigned GET URL generation with dynamic 15-minute expiration for sensitive Form 25D/GMP files | `ARCHITECTURE` | Implementation, interface wiring, and validation of design presigned get url generation with dynamic 15-minute expiration for sensitive form 25d/gmp files. |
| `AYU-ARCH-011-04` | Design asynchronous file processing pipeline (antivirus scanning, PDF watermarking, image thumbnailing) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design asynchronous file processing pipeline (antivirus scanning, pdf watermarking, image thumbnailing). |
| `AYU-ARCH-011-05` | Design document retention, archiving, and DPDPA-compliant cryptographic erasure procedures | `ARCHITECTURE` | Implementation, interface wiring, and validation of design document retention, archiving, and dpdpa-compliant cryptographic erasure procedures. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-011-01`: Design S3/R2 bucket topology, IAM policies, and private vs public bucket segregation
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design s3/r2 bucket topology, iam policies, and private vs public bucket segregation within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-011-02`: Design presigned PUT URL generation pipeline for direct browser uploads with content-length restrictions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design presigned put url generation pipeline for direct browser uploads with content-length restrictions within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-011-03`: Design presigned GET URL generation with dynamic 15-minute expiration for sensitive Form 25D/GMP files
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design presigned get url generation with dynamic 15-minute expiration for sensitive form 25d/gmp files within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-011-04`: Design asynchronous file processing pipeline (antivirus scanning, PDF watermarking, image thumbnailing)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design asynchronous file processing pipeline (antivirus scanning, pdf watermarking, image thumbnailing) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-011-05`: Design document retention, archiving, and DPDPA-compliant cryptographic erasure procedures
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design document retention, archiving, and dpdpa-compliant cryptographic erasure procedures within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/file-storage-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Object storage architecture documented with zero server-side file buffering
- [x] Presigned URL workflow and security parameters specified
- [x] `AYU-ARCH-011-01`: Design S3/R2 bucket topology, IAM policies, and private vs public bucket segregation fully implemented and verified
- [x] `AYU-ARCH-011-02`: Design presigned PUT URL generation pipeline for direct browser uploads with content-length restrictions fully implemented and verified
- [x] `AYU-ARCH-011-03`: Design presigned GET URL generation with dynamic 15-minute expiration for sensitive Form 25D/GMP files fully implemented and verified
- [x] `AYU-ARCH-011-04`: Design asynchronous file processing pipeline (antivirus scanning, PDF watermarking, image thumbnailing) fully implemented and verified
- [x] `AYU-ARCH-011-05`: Design document retention, archiving, and DPDPA-compliant cryptographic erasure procedures fully implemented and verified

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
