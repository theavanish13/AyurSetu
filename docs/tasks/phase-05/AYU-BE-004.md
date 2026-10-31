# AYU-BE-004 – Standardized Error Handling & Global Exception Filter

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-004`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** GlobalExceptionFilter in apps/api/src/common/filters/  

---

## 1. Executive Summary & Objective

Implement the centralized NestJS exception filter to transform all application errors, validation failures, and database exceptions into standardized JSON responses.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-004-01` | Define standard ApiResponse and ApiError envelope interfaces in @ayursetu/types | `ARCHITECTURE` | Implementation, interface wiring, and validation of define standard apiresponse and apierror envelope interfaces in @ayursetu/types. |
| `AYU-BE-004-02` | Implement GlobalExceptionFilter capturing HttpException, PrismaClientKnownRequestError, and unhandled errors | `BACKEND` | Implementation, interface wiring, and validation of implement globalexceptionfilter capturing httpexception, prismaclientknownrequesterror, and unhandled errors. |
| `AYU-BE-004-03` | Map Prisma unique constraint violations (P2002) and record not found (P2025) to 409 Conflict and 404 Not Found | `BACKEND` | Implementation, interface wiring, and validation of map prisma unique constraint violations (p2002) and record not found (p2025) to 409 conflict and 404 not found. |
| `AYU-BE-004-04` | Sanitize internal error messages, stack traces, and database connection strings in production mode | `BACKEND` | Implementation, interface wiring, and validation of sanitize internal error messages, stack traces, and database connection strings in production mode. |
| `AYU-BE-004-05` | Write automated unit tests verifying error format consistency across all HTTP status codes | `TESTING` | Implementation, interface wiring, and validation of write automated unit tests verifying error format consistency across all http status codes. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-004-01`: Define standard ApiResponse and ApiError envelope interfaces in @ayursetu/types
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define standard apiresponse and apierror envelope interfaces in @ayursetu/types within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-004-02`: Implement GlobalExceptionFilter capturing HttpException, PrismaClientKnownRequestError, and unhandled errors
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement globalexceptionfilter capturing httpexception, prismaclientknownrequesterror, and unhandled errors within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-004-03`: Map Prisma unique constraint violations (P2002) and record not found (P2025) to 409 Conflict and 404 Not Found
- **Area:** `BACKEND`
- **Objective:** Implement and verify map prisma unique constraint violations (p2002) and record not found (p2025) to 409 conflict and 404 not found within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-004-04`: Sanitize internal error messages, stack traces, and database connection strings in production mode
- **Area:** `BACKEND`
- **Objective:** Implement and verify sanitize internal error messages, stack traces, and database connection strings in production mode within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-004-05`: Write automated unit tests verifying error format consistency across all HTTP status codes
- **Area:** `TESTING`
- **Objective:** Implement and verify write automated unit tests verifying error format consistency across all http status codes within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/types/src/common.ts`
* `apps/api/src/common/filters/http-exception.filter.ts`
* `apps/api/src/common/filters/tests/global-exception.filter.spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] 100% of API error responses conform to the standard { success: false, error: { code, message, details }, timestamp, correlationId } structure
- [x] Zero internal stack traces leaked to clients in production
- [x] `AYU-BE-004-01`: Define standard ApiResponse and ApiError envelope interfaces in @ayursetu/types fully implemented and verified
- [x] `AYU-BE-004-02`: Implement GlobalExceptionFilter capturing HttpException, PrismaClientKnownRequestError, and unhandled errors fully implemented and verified
- [x] `AYU-BE-004-03`: Map Prisma unique constraint violations (P2002) and record not found (P2025) to 409 Conflict and 404 Not Found fully implemented and verified
- [x] `AYU-BE-004-04`: Sanitize internal error messages, stack traces, and database connection strings in production mode fully implemented and verified
- [x] `AYU-BE-004-05`: Write automated unit tests verifying error format consistency across all HTTP status codes fully implemented and verified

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
2. Verify that unit and integration tests pass cleanly with high test coverage (127 tests passed across 29 suites).
3. Verify that all file touchpoints exist and conform to repository standards.
