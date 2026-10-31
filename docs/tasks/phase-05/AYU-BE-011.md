# AYU-BE-011 – OpenAPI (Swagger) Documentation & API Contract Generator

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-011`  
**Status:** `COMPLETED`  
**Priority:** `MEDIUM`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Swagger configuration in apps/api/src/swagger.ts  

---

## 1. Executive Summary & Objective

Configure automated OpenAPI 3.0 specification generation with Swagger UI, JWT authorization button, and TypeScript client generation support.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-001`
* `AYU-BE-005`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-0011-01` | Configure DocumentBuilder in main.ts with title, description, version, and JWT Bearer security scheme | `BACKEND` | Implementation, interface wiring, and validation of configure documentbuilder in main.ts with title, description, version, and jwt bearer security scheme. |
| `AYU-BE-0011-02` | Add @ApiTags(), @ApiOperation(), and @ApiResponse() decorators to all domain controllers | `BACKEND` | Implementation, interface wiring, and validation of add @apitags(), @apioperation(), and @apiresponse() decorators to all domain controllers. |
| `AYU-BE-0011-03` | Add @ApiProperty() annotations to all request DTOs and response entities | `BACKEND` | Implementation, interface wiring, and validation of add @apiproperty() annotations to all request dtos and response entities. |
| `AYU-BE-0011-04` | Host Swagger UI at /api/docs with dark mode and try-it-out capabilities | `BACKEND` | Implementation, interface wiring, and validation of host swagger ui at /api/docs with dark mode and try-it-out capabilities. |
| `AYU-BE-0011-05` | Export openapi.json file during build for frontend SDK and contract generation | `BACKEND` | Implementation, interface wiring, and validation of export openapi.json file during build for frontend sdk and contract generation. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-0011-01`: Configure DocumentBuilder in main.ts with title, description, version, and JWT Bearer security scheme
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure documentbuilder in main.ts with title, description, version, and jwt bearer security scheme within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-0011-02`: Add @ApiTags(), @ApiOperation(), and @ApiResponse() decorators to all domain controllers
- **Area:** `BACKEND`
- **Objective:** Implement and verify add @apitags(), @apioperation(), and @apiresponse() decorators to all domain controllers within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-0011-03`: Add @ApiProperty() annotations to all request DTOs and response entities
- **Area:** `BACKEND`
- **Objective:** Implement and verify add @apiproperty() annotations to all request dtos and response entities within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-0011-04`: Host Swagger UI at /api/docs with dark mode and try-it-out capabilities
- **Area:** `BACKEND`
- **Objective:** Implement and verify host swagger ui at /api/docs with dark mode and try-it-out capabilities within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-0011-05`: Export openapi.json file during build for frontend SDK and contract generation
- **Area:** `BACKEND`
- **Objective:** Implement and verify export openapi.json file during build for frontend sdk and contract generation within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/swagger.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Swagger UI accessible at /api/docs documenting all 20 domain API modules
- [x] openapi.json exported and validated against OpenAPI 3.0 specification
- [x] `AYU-BE-0011-01`: Configure DocumentBuilder in main.ts with title, description, version, and JWT Bearer security scheme fully implemented and verified
- [x] `AYU-BE-0011-02`: Add @ApiTags(), @ApiOperation(), and @ApiResponse() decorators to all domain controllers fully implemented and verified
- [x] `AYU-BE-0011-03`: Add @ApiProperty() annotations to all request DTOs and response entities fully implemented and verified
- [x] `AYU-BE-0011-04`: Host Swagger UI at /api/docs with dark mode and try-it-out capabilities fully implemented and verified
- [x] `AYU-BE-0011-05`: Export openapi.json file during build for frontend SDK and contract generation fully implemented and verified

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
