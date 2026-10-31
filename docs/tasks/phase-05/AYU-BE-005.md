# AYU-BE-005 – Request Validation Pipeline & DTO Transformer

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-005`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Validation configuration in apps/api/src/common/pipes/  

---

## 1. Executive Summary & Objective

Configure the global ValidationPipe with class-validator and class-transformer to automatically validate and sanitize all incoming request payloads.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-005-01` | Configure global ValidationPipe with whitelist: true, forbidNonWhitelisted: true, and transform: true | `BACKEND` | Implementation, interface wiring, and validation of configure global validationpipe with whitelist: true, forbidnonwhitelisted: true, and transform: true. |
| `AYU-BE-005-02` | Implement custom validators for Indian statutory identifiers (PAN regex, GSTIN checksum, Ayush License formats) | `BACKEND` | Implementation, interface wiring, and validation of implement custom validators for indian statutory identifiers (pan regex, gstin checksum, ayush license formats). |
| `AYU-BE-005-03` | Implement pagination query DTO (PaginationDto) with page, limit, sort, order, and search parameters | `BACKEND` | Implementation, interface wiring, and validation of implement pagination query dto (paginationdto) with page, limit, sort, order, and search parameters. |
| `AYU-BE-005-04` | Implement payload sanitization stripping XSS script tags and HTML injection from string inputs | `BACKEND` | Implementation, interface wiring, and validation of implement payload sanitization stripping xss script tags and html injection from string inputs. |
| `AYU-BE-005-05` | Write unit tests verifying validation pipe behavior against invalid payloads | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying validation pipe behavior against invalid payloads. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-005-01`: Configure global ValidationPipe with whitelist: true, forbidNonWhitelisted: true, and transform: true
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure global validationpipe with whitelist: true, forbidnonwhitelisted: true, and transform: true within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-005-02`: Implement custom validators for Indian statutory identifiers (PAN regex, GSTIN checksum, Ayush License formats)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement custom validators for indian statutory identifiers (pan regex, gstin checksum, ayush license formats) within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-005-03`: Implement pagination query DTO (PaginationDto) with page, limit, sort, order, and search parameters
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement pagination query dto (paginationdto) with page, limit, sort, order, and search parameters within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-005-04`: Implement payload sanitization stripping XSS script tags and HTML injection from string inputs
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement payload sanitization stripping xss script tags and html injection from string inputs within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-005-05`: Write unit tests verifying validation pipe behavior against invalid payloads
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying validation pipe behavior against invalid payloads within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/common/validators/statutory.validator.ts`
* `apps/api/src/common/validators/index.ts`
* `apps/api/src/common/pipes/sanitize.pipe.ts`
* `apps/api/src/common/pipes/validation.pipe.ts`
* `apps/api/src/common/pipes/index.ts`
* `apps/api/src/common/decorators/sanitize.decorator.ts`
* `apps/api/src/common/dto/pagination-query.dto.ts`
* `apps/api/src/common/dto/index.ts`
* `apps/api/src/common/pipes/tests/validation-and-sanitization.spec.ts`
* `apps/api/src/main.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Non-whitelisted payload properties rejected with 400 Bad Request
- [x] Custom validators correctly validate PAN and GSTIN formats
- [x] `AYU-BE-005-01`: Configure global ValidationPipe with whitelist: true, forbidNonWhitelisted: true, and transform: true fully implemented and verified
- [x] `AYU-BE-005-02`: Implement custom validators for Indian statutory identifiers (PAN regex, GSTIN checksum, Ayush License formats) fully implemented and verified
- [x] `AYU-BE-005-03`: Implement pagination query DTO (PaginationDto) with page, limit, sort, order, and search parameters fully implemented and verified
- [x] `AYU-BE-005-04`: Implement payload sanitization stripping XSS script tags and HTML injection from string inputs fully implemented and verified
- [x] `AYU-BE-005-05`: Write unit tests verifying validation pipe behavior against invalid payloads fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=@ayursetu/api
npm run typecheck
npm run lint
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage (150 tests passed across 30 suites).
3. Verify that all file touchpoints exist and conform to repository standards.
