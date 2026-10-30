# PHASE 03 – System Architecture Design

**Phase Number:** 03  
**Status:** COMPLETED  
**Focus Areas:** ARCHITECTURE, DEVOPS  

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

**Status:** COMPLETED

**Dependencies:**
* AYU-REQ-002
* AYU-ROLE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-001-01 | Draft system context diagram depicting clients, applications, DB, and external boundaries | ARCHITECTURE |
| AYU-ARCH-001-02 | Specify application tiering (Web App, Admin App, API Backend, Shared Packages) | ARCHITECTURE |
| AYU-ARCH-001-03 | Document network communication protocols (REST over HTTPS, JSON envelopes, WebSocket readiness) | ARCHITECTURE |
| AYU-ARCH-001-04 | Map multi-tenant isolation boundaries and data tier segregation | ARCHITECTURE |
| AYU-ARCH-001-05 | Conduct architecture review and update docs/architecture/overview.md | ARCHITECTURE |

**Acceptance Criteria:**
* HLD approved and aligned with Modular Monolith principles
* Diagrams rendered in Mermaid syntax
* Multi-tenant data segregation documented

**Deliverables:**
* High-Level Design document in docs/architecture/high-level-design.md

---
### AYU-ARCH-002 – Low-Level Design (LLD) & Service Interactions

**Description:** Produce the Low-Level Design detailing internal module boundaries, dependency injection wiring, service interfaces, and data transformation pipelines.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-002-01 | Document inter-module service call boundaries and dependency injection in NestJS | ARCHITECTURE |
| AYU-ARCH-002-02 | Specify data flow from Controller -> DTO Validation -> Service -> Prisma Repository | ARCHITECTURE |
| AYU-ARCH-002-03 | Detail event-driven internal notifications pattern and EventEmitter2 configuration | ARCHITECTURE |
| AYU-ARCH-002-04 | Establish transaction demarcation and rollback policies using Prisma interactive transactions | ARCHITECTURE |
| AYU-ARCH-002-05 | Document exception handling, error bubbling, and standardized error transformation | ARCHITECTURE |

**Acceptance Criteria:**
* LLD defines exact interface boundaries for all 20 domain modules
* No circular module dependencies permitted
* Transaction boundary and rollback mechanics codified

**Deliverables:**
* Low-Level Design document in docs/architecture/low-level-design.md

---
### AYU-ARCH-003 – Modular Monolith Architecture & Boundaries

**Description:** Define strict modular boundary enforcement policies to ensure clean domain decoupling inside the single backend application.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-003-01 | Establish module export rules (only export public services, DTOs, and interfaces) | ARCHITECTURE |
| AYU-ARCH-003-02 | Document shared cross-cutting concerns (logging, audit, security guards, interceptors) | ARCHITECTURE |
| AYU-ARCH-003-03 | Configure ESLint boundary enforcement rules to block illegal deep module imports | ARCHITECTURE |
| AYU-ARCH-003-04 | Establish refactoring path for future microservices extraction if domain scaling requires it | ARCHITECTURE |
| AYU-ARCH-003-05 | Define shared package dependency graph across apps and packages | ARCHITECTURE |

**Acceptance Criteria:**
* Module isolation rules codified in architectural standards
* Linting rules prevent illegal cross-module private imports
* Shared packages (@ayursetu/types, @ayursetu/ui, @ayursetu/utils) decoupled from app business logic

**Deliverables:**
* Modular Monolith Guidelines in docs/architecture/modular-monolith.md

---
### AYU-ARCH-004 – Public Web Frontend (Next.js 16) Architecture

**Description:** Design the architecture of the public marketplace and client portal frontend using Next.js 16 App Router, React 19, and Tailwind CSS 4.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-004-01 | Design Server Component (RSC) vs Client Component boundaries for optimal SSR and TTFB | ARCHITECTURE |
| AYU-ARCH-004-02 | Design URL routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts | ARCHITECTURE |
| AYU-ARCH-004-03 | Design SEO, dynamic metadata generation, schema.org JSON-LD, and OpenGraph tags for Ayurvedic products | ARCHITECTURE |
| AYU-ARCH-004-04 | Design TanStack Query cache hydration, stale-while-revalidate, and optimistic cart updates | ARCHITECTURE |
| AYU-ARCH-004-05 | Design client-side Zustand store architecture (auth, cart tray, 3-way compare tray, RFQ quote builder) | ARCHITECTURE |

**Acceptance Criteria:**
* Next.js 16 architectural blueprint completed with RSC/RCC demarcations
* Hydration, SEO, and client-state caching strategies defined
* UI layouts support 8-category catalogue, 3-way compare, and 10-stage tracking

**Deliverables:**
* Web Architecture Blueprint in docs/architecture/frontend-web-architecture.md

---
### AYU-ARCH-005 – Admin Dashboard (Next.js 16) Architecture

**Description:** Design the architecture of the internal operational back-office console using Next.js 16 App Router.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-005-01 | Design administrative route tree, nested sidebar navigation, and role-based route access | ARCHITECTURE |
| AYU-ARCH-005-02 | Design split-screen verification desk layout for Form 25D/GMP side-by-side certificate audits | ARCHITECTURE |
| AYU-ARCH-005-03 | Design complex data grid, multi-column sorting, pagination, and persistent filter state management | ARCHITECTURE |
| AYU-ARCH-005-04 | Design product moderation desk layout with automated Schedule E1 poison highlighting | ARCHITECTURE |
| AYU-ARCH-005-05 | Design regulatory case oversight and consultant workload re-assignment interface | ARCHITECTURE |

**Acceptance Criteria:**
* Admin architecture document completed with high-density enterprise dashboard layouts
* Security boundaries, role filtering, and audit trail viewing specified

**Deliverables:**
* Admin Architecture Blueprint in docs/architecture/frontend-admin-architecture.md

---
### AYU-ARCH-006 – NestJS Modular Backend Architecture

**Description:** Design the structural blueprint for NestJS modular composition, dependency injection, lifecycle hooks, and configuration loading.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-006-01 | Design ConfigModule environment schema validation using Joi/Zod with fail-fast startup checks | ARCHITECTURE |
| AYU-ARCH-006-02 | Design global filter, interceptor, guard, and pipe registration order in main.ts | ARCHITECTURE |
| AYU-ARCH-006-03 | Design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks | ARCHITECTURE |
| AYU-ARCH-006-04 | Design health check endpoints (/health/live, /health/ready) monitoring PostgreSQL and Redis | ARCHITECTURE |
| AYU-ARCH-006-05 | Design structured JSON logging architecture with correlation ID propagation across async contexts | ARCHITECTURE |

**Acceptance Criteria:**
* Backend architecture blueprint completed with lifecycle handling and failure recovery
* Connection pool sizing and query performance guardrails documented

**Deliverables:**
* NestJS Architecture Blueprint in docs/architecture/backend-nestjs-architecture.md

---
### AYU-ARCH-007 – Authentication & Identity Architecture

**Description:** Architect the complete identity lifecycle: JWT access/refresh token rotation, secure HTTP-only cookies, social OAuth 2.0, and password hashing with Argon2id.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-001
* AYU-ROLE-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-007-01 | Design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking) | ARCHITECTURE |
| AYU-ARCH-007-02 | Design cookie vs header storage strategy for Next.js SSR vs SPA API calls with SameSite=Lax | ARCHITECTURE |
| AYU-ARCH-007-03 | Design Google OAuth 2.0 PKCE authentication handshake and account linking flow | ARCHITECTURE |
| AYU-ARCH-007-04 | Design SMS/Email OTP verification architecture with rate limiting and replay prevention | ARCHITECTURE |
| AYU-ARCH-007-05 | Design session revocation, multi-device logout, and compromised token blacklisting mechanism | ARCHITECTURE |

**Acceptance Criteria:**
* Identity architecture vetted against OWASP recommendations and DPDPA requirements
* Token payload schemas and cryptographic signing methods finalized

**Deliverables:**
* Auth Architecture Specification in docs/architecture/authentication-architecture.md

---
### AYU-ARCH-008 – Authorization & Policy Enforcement Architecture

**Description:** Design the authorization pipeline utilizing NestJS ExecutionContext, Reflector, custom decorators, and RBAC/ABAC policies.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-007
* AYU-ROLE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-008-01 | Design @RequirePermissions() and @RequirePlatformRoles() custom metadata decorators | ARCHITECTURE |
| AYU-ARCH-008-02 | Design PermissionsGuard evaluating user permissions against requested actions with Super Admin bypass | ARCHITECTURE |
| AYU-ARCH-008-03 | Design OrganizationTenantGuard validating X-Organization-Id and active tenant membership | ARCHITECTURE |
| AYU-ARCH-008-04 | Design ResourceOwnershipInterceptor enforcing ABAC ownership assertions on dynamic entities | ARCHITECTURE |
| AYU-ARCH-008-05 | Design client-side <Gatekeeper> wrapper and usePermission hook contract for frontend apps | ARCHITECTURE |

**Acceptance Criteria:**
* Authorization flow documented with sequence diagrams and decorator contracts
* Dual-tenancy isolation and ownership policies verified against data leak scenarios

**Deliverables:**
* Authorization Architecture Specification in docs/architecture/authorization-architecture.md

---
### AYU-ARCH-009 – Data Storage & Caching Architecture

**Description:** Architect primary relational persistence (PostgreSQL 16), in-memory caching (Redis 7), and distributed locks.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-009-01 | Design PostgreSQL connection pooling strategy, schema isolation, and index maintenance plan | ARCHITECTURE |
| AYU-ARCH-009-02 | Design Redis key namespacing convention (session, cache, locks, queues, rate-limiting) | ARCHITECTURE |
| AYU-ARCH-009-03 | Design distributed inventory locking (Redis Redlock) for 15m cart reservation and checkout stock holds | ARCHITECTURE |
| AYU-ARCH-009-04 | Design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates) | ARCHITECTURE |
| AYU-ARCH-009-05 | Design read-replica readiness and query routing strategy for future high-read scaling | ARCHITECTURE |

**Acceptance Criteria:**
* Data storage and caching blueprint documented
* Redis key namespacing and distributed locking mechanics specified

**Deliverables:**
* Data Storage Architecture in docs/architecture/data-storage-architecture.md

---
### AYU-ARCH-010 – Event-Driven Architecture & Message Queues

**Description:** Architect asynchronous event processing, background workers, and delayed job scheduling using BullMQ and Redis.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-010-01 | Design BullMQ queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking) | ARCHITECTURE |
| AYU-ARCH-010-02 | Design retry policies with exponential backoff and Dead Letter Queue (DLQ) inspection workflows | ARCHITECTURE |
| AYU-ARCH-010-03 | Design cron job scheduling for automated license expiry alerts (T-30/T-15/T-0) and dropped webhook reconciliation | ARCHITECTURE |
| AYU-ARCH-010-04 | Design job idempotency patterns using deterministic job IDs and deduplication keys | ARCHITECTURE |
| AYU-ARCH-010-05 | Design queue monitoring dashboard integration (Bull-Board) for operational visibility | ARCHITECTURE |

**Acceptance Criteria:**
* BullMQ queue blueprint documented with retry, DLQ, and deduplication specifications
* Cron scheduling defined for statutory license monitoring and payment reconciliation

**Deliverables:**
* Event & Queue Architecture in docs/architecture/event-queue-architecture.md

---
### AYU-ARCH-011 – File Storage & Media Processing Architecture

**Description:** Design secure object storage integration (S3 / Cloudflare R2) with presigned URLs, client-side direct uploads, virus scanning, and access control.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-011-01 | Design S3/R2 bucket topology, IAM policies, and private vs public bucket segregation | ARCHITECTURE |
| AYU-ARCH-011-02 | Design presigned PUT URL generation pipeline for direct browser uploads with content-length restrictions | ARCHITECTURE |
| AYU-ARCH-011-03 | Design presigned GET URL generation with dynamic 15-minute expiration for sensitive Form 25D/GMP files | ARCHITECTURE |
| AYU-ARCH-011-04 | Design asynchronous file processing pipeline (antivirus scanning, PDF watermarking, image thumbnailing) | ARCHITECTURE |
| AYU-ARCH-011-05 | Design document retention, archiving, and DPDPA-compliant cryptographic erasure procedures | ARCHITECTURE |

**Acceptance Criteria:**
* Object storage architecture documented with zero server-side file buffering
* Presigned URL workflow and security parameters specified

**Deliverables:**
* File Storage Architecture in docs/architecture/file-storage-architecture.md

---
### AYU-ARCH-012 – Observability, Telemetry & Audit Architecture

**Description:** Design end-to-end monitoring, distributed tracing, application performance monitoring (APM), structured logging, and immutable statutory audit trails.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ARCH-012-01 | Design Winston/Pino structured JSON logger with request correlation IDs and sensitive data masking | ARCHITECTURE |
| AYU-ARCH-012-02 | Design OpenTelemetry tracing instrumentation across HTTP, Prisma, Redis, and BullMQ calls | ARCHITECTURE |
| AYU-ARCH-012-03 | Design Prometheus metrics exporter (/metrics) capturing request latency, queue depth, and DB connections | ARCHITECTURE |
| AYU-ARCH-012-04 | Design immutable forensic audit logging schema capturing actorId, IP, action, resource, and JSON diff | ARCHITECTURE |
| AYU-ARCH-012-05 | Design alerting thresholds for SLA breaches, failed webhooks, authentication spikes, and license lapses | ARCHITECTURE |

**Acceptance Criteria:**
* Observability and telemetry blueprint documented
* Immutable audit trail architecture defined with tamper-evident log specifications

**Deliverables:**
* Observability Blueprint in docs/architecture/observability-architecture.md
