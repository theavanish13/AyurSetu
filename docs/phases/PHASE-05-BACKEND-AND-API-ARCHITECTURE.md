# PHASE 05 – Backend Architecture & API Design

**Phase Number:** 05  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, API, ARCHITECTURE  

---

## 1. Phase Overview & Objectives

This phase establishes the foundational specifications, engineering designs, and operational baselines required for the AyurSetu platform. All tasks and subtasks are planned to enable parallel execution across backend, frontend, database, and integration teams.

---

## 2. Parallel Development Strategy

* **Specifications & Contracts First:** Data models, DTOs, and API contracts are finalized before functional components are coded.
* **Independent Workstreams:**
  * **Backend Engineers** implement models, migrations, controllers, services, and tests.
  * **Frontend Engineers** implement layouts, screens, forms, tables, and mock client integrations.
* **Contract Integration:** Once backend endpoints pass integration tests, live API client integration is performed with zero breaking changes.

---

## 3. Tasks & Subtasks Breakdown

### AYU-API-001 – Backend Module Boundaries & Dependency Graph

**Description:** Establish the exact module boundary rules, imports/exports, and dependency directions across all 20 domain modules in NestJS.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-002
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-001-01 | Define module import graph to ensure zero circular dependencies | ARCHITECTURE |
| AYU-API-001-02 | Establish SharedModule / CoreModule for common singleton services | BACKEND |
| AYU-API-001-03 | Document module responsibility matrix in docs/api/module-boundaries.md | DOCUMENTATION |


**Acceptance Criteria:**
* Module graph strictly acyclic
* Clean separation of concerns enforced

**Deliverables:**
* Module boundaries specification in docs/api/module-boundaries.md

---
### AYU-API-002 – Controller & Service Engineering Standards

**Description:** Formalize concrete conventions for NestJS controllers and services: thin controllers, injected services, explicit return typing, and lifecycle hooks.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-API-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-002-01 | Define controller template with standard route decorators and swagger annotations | BACKEND |
| AYU-API-002-02 | Define service template with transaction support and domain event emission | BACKEND |


**Acceptance Criteria:**
* Templates codified and published to developer docs
* All existing modules reviewed against conventions

**Deliverables:**
* Controller & Service Guidelines in docs/api/controller-service-standards.md

---
### AYU-API-003 – DTO Validation Pipeline & Class-Validator Standards

**Description:** Codify validation conventions using class-validator and class-transformer for request bodies, query params, and path params.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-API-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-003-01 | Standardize validation decorators (@IsString, @IsUUID, @IsEnum, @Min, @ValidateNested) | BACKEND |
| AYU-API-003-02 | Implement custom decorators for AYUSH license formats and GSTIN validation | BACKEND |
| AYU-API-003-03 | Configure global ValidationPipe with whitelist: true and transform: true | BACKEND |


**Acceptance Criteria:**
* Invalid inputs rejected with 400 Bad Request and detailed field error maps
* Custom AYUSH validators tested

**Deliverables:**
* DTO Validation Guidelines in docs/api/dto-validation-standards.md

---
### AYU-API-004 – Repository & Prisma Data Access Conventions

**Description:** Establish conventions for querying database via PrismaService, implementing data access patterns, and preventing N+1 query problems.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-004-01 | Document Prisma query best practices (select only needed fields, avoid over-fetching) | BACKEND |
| AYU-API-004-02 | Establish pattern for eager vs lazy relation loading (include vs separate queries) | BACKEND |


**Acceptance Criteria:**
* Query conventions documented
* N+1 prevention strategies standardized

**Deliverables:**
* Prisma Access Conventions in docs/api/prisma-access-conventions.md

---
### AYU-API-005 – RESTful URI Conventions & Versioning Strategy

**Description:** Standardize URI structure, resource naming, path hierarchies, and semantic versioning under /api/v1.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-API-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-005-01 | Define URI templates for nested resources (/organizations/:orgId/members) | BACKEND |
| AYU-API-005-02 | Define action-oriented endpoint conventions (/cases/:id/assign, /quotes/:id/accept) | BACKEND |


**Acceptance Criteria:**
* All existing and planned endpoints follow RESTful standards
* No inconsistent casing or singular URIs

**Deliverables:**
* REST URI Specification in docs/api/rest-uri-specification.md

---
### AYU-API-006 – Standard Request, Response & Pagination Envelopes

**Description:** Implement and document standard JSON envelopes for single item, paginated collections, and metadata payloads.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-API-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-006-01 | Implement TransformInterceptor standardizing { success: true, statusCode, data, timestamp } | BACKEND |
| AYU-API-006-02 | Implement PageMetaDto and PaginatedResponseDto for cursor and offset pagination | BACKEND |


**Acceptance Criteria:**
* All successful responses conform to the standard envelope format
* Pagination metadata provides total pages and items

**Deliverables:**
* Standard Response Specification in docs/api/response-envelopes.md

---
### AYU-API-007 – Query Filtering, Searching & Multi-Sort Conventions

**Description:** Establish standard query string parser for complex filtering, full-text searching, and multi-field sorting.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-API-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-007-01 | Create reusable PaginationQueryDto and FilterQueryDto | BACKEND |
| AYU-API-007-02 | Build Prisma helper function to translate query DTO to where and orderBy clauses | BACKEND |


**Acceptance Criteria:**
* Unified filtering format supported across all collection endpoints
* SQL injection attempts neutralized

**Deliverables:**
* Query Filter Guidelines in docs/api/query-filtering-standards.md

---
### AYU-API-008 – Global Exception Filter & HTTP Status Mappings

**Description:** Implement AllExceptionsFilter catching NestJS exceptions, Prisma errors (P2002, P2025), and uncaught exceptions.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-API-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-008-01 | Map Prisma unique constraint violation (P2002) to 409 Conflict | BACKEND |
| AYU-API-008-02 | Map Prisma not found error (P2025) to 404 Not Found | BACKEND |
| AYU-API-008-03 | Format consistent error JSON envelope with validation error arrays | BACKEND |


**Acceptance Criteria:**
* Zero unhandled exceptions crash the server
* Errors return uniform JSON payload with timestamp and path

**Deliverables:**
* Exception Filter Specification in docs/api/exception-handling.md

---
### AYU-API-009 – API Authentication & JWT Extraction Pipeline

**Description:** Implement JwtAuthGuard, Passport strategy, and token extraction from Authorization header and secure cookies.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-009-01 | Implement JwtStrategy verifying token signature and expiration | BACKEND |
| AYU-API-009-02 | Implement @CurrentUser() parameter decorator injecting validated UserSession | BACKEND |
| AYU-API-009-03 | Implement @Public() decorator bypassing authentication for open endpoints | BACKEND |


**Acceptance Criteria:**
* Unauthenticated requests to protected endpoints return 401 Unauthorized
* UserSession populated correctly on request

**Deliverables:**
* Authentication Pipeline Spec in docs/api/authentication-pipeline.md

---
### AYU-API-010 – API Authorization Guards & Policy Decorators

**Description:** Implement RolesGuard and PermissionsGuard enforcing RBAC and organization tenant checks across controllers.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-API-009
* AYU-ROLE-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-010-01 | Implement @Roles(...) decorator and RolesGuard | BACKEND |
| AYU-API-010-02 | Implement @Permissions(...) decorator and PermissionsGuard | BACKEND |
| AYU-API-010-03 | Implement OrganizationMemberGuard checking active tenancy via X-Organization-Id header | BACKEND |


**Acceptance Criteria:**
* Unauthorized requests return 403 Forbidden
* Cross-tenant resource access strictly blocked

**Deliverables:**
* Authorization Guards Spec in docs/api/authorization-guards.md

---
### AYU-API-011 – OpenAPI 3.0 / Swagger Documentation Standards

**Description:** Configure automated Swagger generation with OpenAPI 3.0 annotations, grouping endpoints by business domain.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-API-002
* AYU-API-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-API-011-01 | Configure SwaggerModule with BearerAuth, metadata, and tags | BACKEND |
| AYU-API-011-02 | Ensure all 20 modules have explicit tags and descriptions in Swagger | BACKEND |
| AYU-API-011-03 | Verify interactive documentation is accessible at /docs | TESTING |


**Acceptance Criteria:**
* Swagger UI interactive and functional at /docs
* All request/response schemas accurately documented

**Deliverables:**
* API Documentation Guide in docs/api/swagger-standards.md

---
