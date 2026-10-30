# PHASE 03 – System Architecture Design

**Phase Number:** 03  
**Status:** BACKLOG  
**Focus Areas:** ARCHITECTURE  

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

### AYU-ARCH-001 – High-Level Design (HLD) & System Topology

**Description:** Create the comprehensive High-Level Design document detailing the monorepo architecture, application tiers, communication protocols, and system boundaries.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REQ-002
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-001-01 | Draft system context diagram depicting clients, applications, DB, and external boundaries | ARCHITECTURE |
| AYU-ARCH-001-02 | Specify application tiering (Web App, Admin App, API Backend, Shared Packages) | ARCHITECTURE |
| AYU-ARCH-001-03 | Document network communication protocols (REST over HTTPS, JSON envelopes) | ARCHITECTURE |
| AYU-ARCH-001-04 | Conduct architecture review and update docs/architecture/overview.md | ARCHITECTURE |


**Acceptance Criteria:**
* HLD approved and aligned with Modular Monolith principles
* Diagrams rendered in Mermaid

**Deliverables:**
* High-Level Design document in docs/architecture/high-level-design.md

---
### AYU-ARCH-002 – Low-Level Design (LLD) & Service Interactions

**Description:** Produce the Low-Level Design detailing internal module boundaries, dependency injection wiring, service interfaces, and data transformation pipelines.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-002-01 | Document inter-module service call boundaries in NestJS | ARCHITECTURE |
| AYU-ARCH-002-02 | Specify data flow from Controller -> DTO Validation -> Service -> Prisma | ARCHITECTURE |
| AYU-ARCH-002-03 | Detail event-driven internal notifications pattern | ARCHITECTURE |


**Acceptance Criteria:**
* LLD defines exact interface boundaries for all 20 domain modules
* No circular module dependencies

**Deliverables:**
* Low-Level Design document in docs/architecture/low-level-design.md

---
### AYU-ARCH-003 – Modular Monolith Architecture & Boundaries

**Description:** Define strict modular boundary enforcement policies to ensure clean domain decoupling inside the single backend application.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-003-01 | Establish module export rules (only export public services and interfaces) | ARCHITECTURE |
| AYU-ARCH-003-02 | Document shared cross-cutting concerns (logging, audit, security) | ARCHITECTURE |
| AYU-ARCH-003-03 | Establish refactoring path for future microservices if domain scaling requires it | ARCHITECTURE |


**Acceptance Criteria:**
* Module isolation rules codified in architectural standards
* Linting rules prevent illegal cross-module private imports

**Deliverables:**
* Modular Monolith Guidelines in docs/architecture/modular-monolith.md

---
### AYU-ARCH-004 – Public Web Frontend (Next.js 16) Architecture

**Description:** Design the architecture of the public marketplace and client portal frontend using Next.js 16 App Router, React 19, and Tailwind CSS 4.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-004-01 | Design Server Component (RSC) vs Client Component boundaries | ARCHITECTURE |
| AYU-ARCH-004-02 | Design URL routing structure for marketplace, client portal, and accounts | ARCHITECTURE |
| AYU-ARCH-004-03 | Design SEO, metadata generation, and OpenGraph strategy | ARCHITECTURE |
| AYU-ARCH-004-04 | Design TanStack Query caching and optimistic UI updates | ARCHITECTURE |


**Acceptance Criteria:**
* Next.js 16 architectural blueprint completed
* Hydration and caching strategies defined

**Deliverables:**
* Web Architecture Blueprint in docs/architecture/frontend-web-architecture.md

---
### AYU-ARCH-005 – Admin Dashboard (Next.js 16) Architecture

**Description:** Design the architecture of the internal operational back-office console using Next.js 16 App Router.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-005-01 | Design administrative route tree and nested sidebar navigation | ARCHITECTURE |
| AYU-ARCH-005-02 | Design role-gated admin views and navigation filtering | ARCHITECTURE |
| AYU-ARCH-005-03 | Design complex data grid and filtering state management | ARCHITECTURE |


**Acceptance Criteria:**
* Admin architecture document completed
* Security boundaries documented

**Deliverables:**
* Admin Architecture Blueprint in docs/architecture/frontend-admin-architecture.md

---
### AYU-ARCH-006 – NestJS Modular Backend Architecture

**Description:** Design the structural blueprint for NestJS modular composition, dependency injection, lifecycle hooks, and configuration loading.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-006-01 | Design ConfigModule environment schema validation using Joi/Zod | ARCHITECTURE |
| AYU-ARCH-006-02 | Design global filter, interceptor, and pipe registration order | ARCHITECTURE |
| AYU-ARCH-006-03 | Design health check, graceful shutdown, and connection pooling strategy | ARCHITECTURE |


**Acceptance Criteria:**
* Backend architecture blueprint completed
* Lifecycle handling defined

**Deliverables:**
* NestJS Architecture Blueprint in docs/architecture/backend-nestjs-architecture.md

---
### AYU-ARCH-007 – Authentication & Identity Architecture

**Description:** Architect the complete identity lifecycle: JWT access/refresh token rotation, secure HTTP-only cookies, social OAuth 2.0, and password hashing with Argon2/bcrypt.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-001
* AYU-ROLE-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-007-01 | Design dual token system (short-lived access token, long-lived refresh token) | ARCHITECTURE |
| AYU-ARCH-007-02 | Design cookie vs header storage strategy for Next.js SSR vs SPA calls | ARCHITECTURE |
| AYU-ARCH-007-03 | Design Google OAuth 2.0 PKCE authentication handshake | ARCHITECTURE |
| AYU-ARCH-007-04 | Design session revocation and token blacklisting mechanism | ARCHITECTURE |


**Acceptance Criteria:**
* Identity architecture vetted against OWASP security recommendations
* Token payload schemas finalized

**Deliverables:**
* Auth Architecture Specification in docs/architecture/authentication-architecture.md

---
### AYU-ARCH-008 – Authorization & Policy Enforcement Architecture

**Description:** Design the authorization pipeline utilizing NestJS ExecutionContext, Reflector, custom decorators, and Casl / RBAC policies.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-007
* AYU-ROLE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-008-01 | Design @RequirePermissions() and @RequireRoles() decorators | ARCHITECTURE |
| AYU-ARCH-008-02 | Design PermissionsGuard evaluating user permissions against requested actions | ARCHITECTURE |
| AYU-ARCH-008-03 | Design tenant context guard verifying organization membership | ARCHITECTURE |


**Acceptance Criteria:**
* Authorization flow documented with sequence diagrams
* Zero bypass vulnerabilities

**Deliverables:**
* Authorization Architecture in docs/architecture/authorization-architecture.md

---
### AYU-ARCH-009 – Multi-Tenant Data Isolation Strategy

**Description:** Architect multi-tenant database isolation inside a shared PostgreSQL schema using organization-scoped foreign keys and automatic query filtering.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-008
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-009-01 | Define organization_id partitioning and compound indexing patterns | ARCHITECTURE |
| AYU-ARCH-009-02 | Design Prisma extension / middleware for automatic tenant scoping | ARCHITECTURE |
| AYU-ARCH-009-03 | Define cross-tenant data access policies for platform administrators | ARCHITECTURE |


**Acceptance Criteria:**
* Tenant isolation blueprint ensures zero cross-tenant data leakage
* Prisma query wrapping specified

**Deliverables:**
* Data Isolation Strategy in docs/architecture/multi-tenancy-architecture.md

---
### AYU-ARCH-010 – Shared Monorepo Packages Architecture

**Description:** Design the package boundaries, dependency graphs, and build outputs for packages/types, packages/validations, packages/ui, and packages/utils.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-010-01 | Specify @ayursetu/types exports (domain models, enums, DTO interfaces) | ARCHITECTURE |
| AYU-ARCH-010-02 | Specify @ayursetu/validations exports (Zod schemas for forms and API) | ARCHITECTURE |
| AYU-ARCH-010-03 | Specify @ayursetu/ui exports (reusable primitives, design system) | ARCHITECTURE |
| AYU-ARCH-010-04 | Specify @ayursetu/utils exports (date, currency, formatting helpers) | ARCHITECTURE |


**Acceptance Criteria:**
* Package boundaries prevent circular workspace dependencies
* Zero runtime node_modules duplication

**Deliverables:**
* Shared Packages Architecture in docs/architecture/shared-packages-architecture.md

---
### AYU-ARCH-011 – Centralized Error Handling & Logging Architecture

**Description:** Architect structured JSON logging, global exception filters, error code catalogs, and contextual tracking.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-011-01 | Design structured logging schema (timestamp, level, context, correlationId, message) | ARCHITECTURE |
| AYU-ARCH-011-02 | Design AllExceptionsFilter mapping domain errors to HTTP responses | ARCHITECTURE |
| AYU-ARCH-011-03 | Catalog system error codes (ERR_AUTH_001, ERR_REG_001, etc.) | ARCHITECTURE |


**Acceptance Criteria:**
* Error envelope standards adhered to across all services
* Sensitive data excluded from error logs

**Deliverables:**
* Error & Logging Architecture in docs/architecture/logging-error-architecture.md

---
### AYU-ARCH-012 – Database Transaction Management Strategy

**Description:** Define transaction boundaries, atomicity guarantees, and rollback mechanisms for complex multi-entity domain workflows.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-002
* AYU-ARCH-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-012-01 | Design interactive transactions pattern using PrismaClient.$transaction | ARCHITECTURE |
| AYU-ARCH-012-02 | Document transactional boundaries for Order Creation & Stock Reservation | ARCHITECTURE |
| AYU-ARCH-012-03 | Document transactional boundaries for Quotation Acceptance & PO Generation | ARCHITECTURE |


**Acceptance Criteria:**
* Transaction isolation levels and timeout configurations documented
* Deadlock prevention strategies included

**Deliverables:**
* Transaction Strategy in docs/architecture/transaction-management.md

---
