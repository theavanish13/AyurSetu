# AYU-BE-007 – Secure File Storage & Presigned URL Gateway

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-007`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Storage module in apps/api/src/modules/storage/  

---

## 1. Executive Summary & Objective

Implement the file storage service supporting local disk storage for development and AWS S3 / Cloudflare R2 for production with presigned URLs.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-011`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-007-01` | Implement StorageService interface and S3/R2 adapter using @aws-sdk/client-s3 | `BACKEND` | Implementation, interface wiring, and validation of implement storageservice interface and s3/r2 adapter using @aws-sdk/client-s3. |
| `AYU-BE-007-02` | Implement local disk storage adapter for offline development and testing environments | `BACKEND` | Implementation, interface wiring, and validation of implement local disk storage adapter for offline development and testing environments. |
| `AYU-BE-007-03` | Implement presigned PUT URL generation endpoint with MIME-type validation and max file size limits | `BACKEND` | Implementation, interface wiring, and validation of implement presigned put url generation endpoint with mime-type validation and max file size limits. |
| `AYU-BE-007-04` | Implement presigned GET URL generation with dynamic 15-minute expiration for sensitive regulatory documents | `BACKEND` | Implementation, interface wiring, and validation of implement presigned get url generation with dynamic 15-minute expiration for sensitive regulatory documents. |
| `AYU-BE-007-05` | Implement file upload confirmation endpoint updating Document entity with S3 key, checksum, and size | `BACKEND` | Implementation, interface wiring, and validation of implement file upload confirmation endpoint updating document entity with s3 key, checksum, and size. |
| `AYU-BE-007-06` | Write integration tests verifying presigned URL generation, expiration, and MIME-type restrictions | `TESTING` | Implementation, interface wiring, and validation of write integration tests verifying presigned url generation, expiration, and mime-type restrictions. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-007-01`: Implement StorageService interface and S3/R2 adapter using @aws-sdk/client-s3
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement storageservice interface and s3/r2 adapter using @aws-sdk/client-s3 within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-007-02`: Implement local disk storage adapter for offline development and testing environments
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement local disk storage adapter for offline development and testing environments within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-007-03`: Implement presigned PUT URL generation endpoint with MIME-type validation and max file size limits
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement presigned put url generation endpoint with mime-type validation and max file size limits within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-007-04`: Implement presigned GET URL generation with dynamic 15-minute expiration for sensitive regulatory documents
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement presigned get url generation with dynamic 15-minute expiration for sensitive regulatory documents within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-007-05`: Implement file upload confirmation endpoint updating Document entity with S3 key, checksum, and size
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement file upload confirmation endpoint updating document entity with s3 key, checksum, and size within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-007-06`: Write integration tests verifying presigned URL generation, expiration, and MIME-type restrictions
- **Area:** `TESTING`
- **Objective:** Implement and verify write integration tests verifying presigned url generation, expiration, and mime-type restrictions within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/storage/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Secure presigned URL workflow operates with zero server-side file buffering
- [ ] S3 adapter switches seamlessly between AWS S3, Cloudflare R2, and local disk
- [ ] `AYU-BE-007-01`: Implement StorageService interface and S3/R2 adapter using @aws-sdk/client-s3 fully implemented and verified
- [ ] `AYU-BE-007-02`: Implement local disk storage adapter for offline development and testing environments fully implemented and verified
- [ ] `AYU-BE-007-03`: Implement presigned PUT URL generation endpoint with MIME-type validation and max file size limits fully implemented and verified
- [ ] `AYU-BE-007-04`: Implement presigned GET URL generation with dynamic 15-minute expiration for sensitive regulatory documents fully implemented and verified
- [ ] `AYU-BE-007-05`: Implement file upload confirmation endpoint updating Document entity with S3 key, checksum, and size fully implemented and verified
- [ ] `AYU-BE-007-06`: Write integration tests verifying presigned URL generation, expiration, and MIME-type restrictions fully implemented and verified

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
