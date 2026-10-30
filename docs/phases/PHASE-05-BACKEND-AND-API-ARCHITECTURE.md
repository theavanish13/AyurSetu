# PHASE 05 – Backend Architecture & API Design

**Phase Number:** 05  
**Status:** BACKLOG  
**Focus Areas:** ARCHITECTURE, BACKEND, DOCUMENTATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase establishes the structural engineering foundation of the centralized NestJS backend REST API. It implements the modular monolith architecture, standardized DTO validation pipelines, global error filters, file upload gateways, BullMQ background job queues, and OpenAPI documentation.

---

## 2. Parallel Development Strategy

* **API First:** Controller signatures, DTOs, and OpenAPI annotations are codified before business services are written.
* **Service Interfaces:** All domain services implement explicit TypeScript interfaces, enabling frontend mock API integration and isolated unit testing.

---

## 3. Tasks & Subtasks Breakdown

### AYU-BE-001 – NestJS Modular Monolith Scaffolding & Module Topology

**Description:** Scaffold the complete directory structure and module wiring for all 20 business domains inside the centralized NestJS API application.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-001-01 | Create module directories under apps/api/src/modules/ for all 20 domains | BACKEND |
| AYU-BE-001-02 | Wire all domain modules into AppModule with clean dependency imports | BACKEND |
| AYU-BE-001-03 | Configure NestJS CLI schematics and path alias mappings in tsconfig.json | BACKEND |
| AYU-BE-001-04 | Configure NestJS lifecycle hooks and graceful shutdown handlers | BACKEND |
| AYU-BE-001-05 | Implement module boundary testing ensuring no unauthorized cross-module imports | TESTING |

**Acceptance Criteria:**
* All 20 domain modules scaffolded and registered in AppModule
* App starts cleanly on port 4000 with zero circular dependency warnings

**Deliverables:**
* Module scaffolding in apps/api/src/modules/

---
### AYU-BE-002 – Centralized Configuration & Environment Validation

**Description:** Implement the ConfigModule with strict schema validation using Joi/Zod to ensure the backend fails fast if required environment variables are missing.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-002-01 | Define TypeScript configuration interface and Zod validation schema for all environment variables | BACKEND |
| AYU-BE-002-02 | Implement ConfigService wrapper providing strongly-typed getters for DB, Redis, JWT, and S3 configs | BACKEND |
| AYU-BE-002-03 | Configure .env.example with comprehensive documentation and secure defaults | DOCUMENTATION |
| AYU-BE-002-04 | Add startup validation test asserting that missing critical variables abort process bootstrap | TESTING |
| AYU-BE-002-05 | Implement dynamic configuration reloading support for non-sensitive runtime flags | BACKEND |

**Acceptance Criteria:**
* Backend fails fast with informative error messages when required environment variables are absent
* ConfigService provides typed configuration across all modules

**Deliverables:**
* Config module in apps/api/src/config/

---
### AYU-BE-003 – Prisma Service, Repository Pattern & Transaction Manager

**Description:** Wrap PrismaClient in an injectable NestJS service with connection management, query logging, soft delete middleware, and transaction helpers.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-003
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-003-01 | Implement PrismaService with onModuleInit connection pool and onModuleDestroy cleanup | BACKEND |
| AYU-BE-003-02 | Implement Prisma query logging middleware with execution duration tracking and slow query alerts (>200ms) | BACKEND |
| AYU-BE-003-03 | Implement generic BaseRepository providing common CRUD, pagination, and multi-tenant scoping methods | BACKEND |
| AYU-BE-003-04 | Implement TransactionManager helper for managing multi-table Prisma interactive transactions | BACKEND |
| AYU-BE-003-05 | Write integration test verifying connection pooling, transaction rollbacks, and query timeout handling | TESTING |

**Acceptance Criteria:**
* PrismaService injectable in all modules with clean transaction management
* Slow query warnings logged with execution duration

**Deliverables:**
* PrismaService in apps/api/src/prisma/

---
### AYU-BE-004 – Standardized Error Handling & Global Exception Filter

**Description:** Implement the centralized NestJS exception filter to transform all application errors, validation failures, and database exceptions into standardized JSON responses.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-004-01 | Define standard ApiResponse and ApiError envelope interfaces in @ayursetu/types | ARCHITECTURE |
| AYU-BE-004-02 | Implement GlobalExceptionFilter capturing HttpException, PrismaClientKnownRequestError, and unhandled errors | BACKEND |
| AYU-BE-004-03 | Map Prisma unique constraint violations (P2002) and record not found (P2025) to 409 Conflict and 404 Not Found | BACKEND |
| AYU-BE-004-04 | Sanitize internal error messages, stack traces, and database connection strings in production mode | BACKEND |
| AYU-BE-004-05 | Write automated unit tests verifying error format consistency across all HTTP status codes | TESTING |

**Acceptance Criteria:**
* 100% of API error responses conform to the standard { success: false, error: { code, message, details }, timestamp, correlationId } structure
* Zero internal stack traces leaked to clients in production

**Deliverables:**
* GlobalExceptionFilter in apps/api/src/common/filters/

---
### AYU-BE-005 – Request Validation Pipeline & DTO Transformer

**Description:** Configure the global ValidationPipe with class-validator and class-transformer to automatically validate and sanitize all incoming request payloads.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-005-01 | Configure global ValidationPipe with whitelist: true, forbidNonWhitelisted: true, and transform: true | BACKEND |
| AYU-BE-005-02 | Implement custom validators for Indian statutory identifiers (PAN regex, GSTIN checksum, Ayush License formats) | BACKEND |
| AYU-BE-005-03 | Implement pagination query DTO (PaginationDto) with page, limit, sort, order, and search parameters | BACKEND |
| AYU-BE-005-04 | Implement payload sanitization stripping XSS script tags and HTML injection from string inputs | BACKEND |
| AYU-BE-005-05 | Write unit tests verifying validation pipe behavior against invalid payloads | TESTING |

**Acceptance Criteria:**
* Non-whitelisted payload properties rejected with 400 Bad Request
* Custom validators correctly validate PAN and GSTIN formats

**Deliverables:**
* Validation configuration in apps/api/src/common/pipes/

---
### AYU-BE-006 – Response Serialization & Standard Envelope Interceptor

**Description:** Implement the response transformation interceptor to wrap all successful controller responses in a uniform JSON envelope with pagination metadata.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-006-01 | Implement TransformInterceptor wrapping data in { success: true, data, meta, timestamp, correlationId } | BACKEND |
| AYU-BE-006-02 | Support PaginatedResponse<T> with totalItems, currentPage, totalPages, hasNext, and hasPrevious | BACKEND |
| AYU-BE-006-03 | Implement @Exclude() serialization stripping password hashes and sensitive internal fields | BACKEND |
| AYU-BE-006-04 | Implement @BypassTransform() decorator for raw file streams, PDF downloads, and third-party webhooks | BACKEND |
| AYU-BE-006-05 | Write unit tests validating envelope generation and selective serialization | TESTING |

**Acceptance Criteria:**
* All successful API endpoints return consistent enveloped JSON
* Sensitive fields automatically stripped from responses

**Deliverables:**
* TransformInterceptor in apps/api/src/common/interceptors/

---
### AYU-BE-007 – Secure File Storage & Presigned URL Gateway

**Description:** Implement the file storage service supporting local disk storage for development and AWS S3 / Cloudflare R2 for production with presigned URLs.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-011
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-007-01 | Implement StorageService interface and S3/R2 adapter using @aws-sdk/client-s3 | BACKEND |
| AYU-BE-007-02 | Implement local disk storage adapter for offline development and testing environments | BACKEND |
| AYU-BE-007-03 | Implement presigned PUT URL generation endpoint with MIME-type validation and max file size limits | BACKEND |
| AYU-BE-007-04 | Implement presigned GET URL generation with dynamic 15-minute expiration for sensitive regulatory documents | BACKEND |
| AYU-BE-007-05 | Implement file upload confirmation endpoint updating Document entity with S3 key, checksum, and size | BACKEND |
| AYU-BE-007-06 | Write integration tests verifying presigned URL generation, expiration, and MIME-type restrictions | TESTING |

**Acceptance Criteria:**
* Secure presigned URL workflow operates with zero server-side file buffering
* S3 adapter switches seamlessly between AWS S3, Cloudflare R2, and local disk

**Deliverables:**
* Storage module in apps/api/src/modules/storage/

---
### AYU-BE-008 – Background Job Queues & Worker Service (BullMQ)

**Description:** Implement BullMQ queues and worker processors for asynchronous tasks: email delivery, document virus scanning, order notifications, and payment reconciliation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-010
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-008-01 | Configure BullModule with Redis connection pool and queue definitions in apps/api/src/queues/ | BACKEND |
| AYU-BE-008-02 | Implement EmailNotificationWorker processing transactional emails with exponential backoff retries | BACKEND |
| AYU-BE-008-03 | Implement DocumentProcessingWorker handling checksum generation and virus scanning | BACKEND |
| AYU-BE-008-04 | Implement LicenseExpiryCronWorker running daily scans for licenses expiring in 30, 15, and 0 days | BACKEND |
| AYU-BE-008-05 | Implement PaymentReconciliationWorker checking pending Razorpay orders every 10 minutes | BACKEND |

**Acceptance Criteria:**
* BullMQ workers process background jobs reliably with retry policies and DLQ routing
* Cron jobs scheduled and executed accurately

**Deliverables:**
* Queue workers in apps/api/src/queues/

---
### AYU-BE-009 – Multi-Channel Notification Service (Email, SMS, WhatsApp)

**Description:** Implement the notification dispatch service supporting templated emails (Resend/SES), SMS (MSG91), and WhatsApp Cloud API notifications.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-009-01 | Implement NotificationService interface with multi-provider abstraction | BACKEND |
| AYU-BE-009-02 | Implement HTML email templating engine for OTP codes, order confirmations, and regulatory status updates | BACKEND |
| AYU-BE-009-03 | Implement SMS gateway adapter with fallback mechanism for Indian telecom DLT compliance | BACKEND |
| AYU-BE-009-04 | Implement WhatsApp Cloud API interface for order tracking links and regulatory SLA urgent reminders | BACKEND |
| AYU-BE-009-05 | Implement user notification preference checks respecting opt-outs for marketing communications | BACKEND |

**Acceptance Criteria:**
* Templated notifications render cleanly on desktop and mobile clients
* DLT template registration parameters supported for Indian statutory SMS

**Deliverables:**
* Notification module in apps/api/src/modules/notifications/

---
### AYU-BE-010 – Forensic Audit Logging Interceptor & Service

**Description:** Implement the automatic audit logging interceptor capturing actor ID, IP address, user agent, action, target resource, and JSON diff for privileged operations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-003
* AYU-BE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-010-01 | Implement @AuditLog({ action, resource }) custom method decorator | BACKEND |
| AYU-BE-010-02 | Implement AuditLogInterceptor extracting HTTP metadata, caller identity, and entity changes | BACKEND |
| AYU-BE-010-03 | Implement AuditLogService writing immutable records to audit_logs PostgreSQL table | BACKEND |
| AYU-BE-010-04 | Ensure audit logging runs asynchronously without delaying user request response time | BACKEND |
| AYU-BE-010-05 | Write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting | TESTING |

**Acceptance Criteria:**
* All privileged mutations (user edits, verification approvals, case updates, order refunds) recorded in audit log
* Zero sensitive credentials logged

**Deliverables:**
* Audit logging module in apps/api/src/modules/audit/

---
### AYU-BE-011 – OpenAPI (Swagger) Documentation & API Contract Generator

**Description:** Configure automated OpenAPI 3.0 specification generation with Swagger UI, JWT authorization button, and TypeScript client generation support.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-001
* AYU-BE-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-BE-0011-01 | Configure DocumentBuilder in main.ts with title, description, version, and JWT Bearer security scheme | BACKEND |
| AYU-BE-0011-02 | Add @ApiTags(), @ApiOperation(), and @ApiResponse() decorators to all domain controllers | BACKEND |
| AYU-BE-0011-03 | Add @ApiProperty() annotations to all request DTOs and response entities | BACKEND |
| AYU-BE-0011-04 | Host Swagger UI at /api/docs with dark mode and try-it-out capabilities | BACKEND |
| AYU-BE-0011-05 | Export openapi.json file during build for frontend SDK and contract generation | BACKEND |

**Acceptance Criteria:**
* Swagger UI accessible at /api/docs documenting all 20 domain API modules
* openapi.json exported and validated against OpenAPI 3.0 specification

**Deliverables:**
* Swagger configuration in apps/api/src/swagger.ts
