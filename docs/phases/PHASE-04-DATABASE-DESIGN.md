# PHASE 04 – Database Architecture & Prisma Schema

**Phase Number:** 04  
**Status:** BACKLOG  
**Focus Areas:** DATABASE, DEVOPS  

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

### AYU-DB-001 – Domain Entity Identification & Data Dictionary

**Description:** Identify all database entities across Identity, Organizations, Regulatory, Documents, Marketplace, B2B, Orders, and Administration, documenting every column and constraint.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-REQ-004
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-001-01 | Define Identity & Organization entities (User, Session, Organization, Member, Role, Permission) | DATABASE |
| AYU-DB-001-02 | Define Regulatory entities (Service, Application, Case, CaseActivity, Quotation, Document) | DATABASE |
| AYU-DB-001-03 | Define Product & Marketplace entities (Category, Brand, Product, Variant, PriceTier, Review) | DATABASE |
| AYU-DB-001-04 | Define B2B & Commerce entities (RFQ, RFQItem, SupplierQuote, Order, OrderItem, Payment, Invoice) | DATABASE |
| AYU-DB-001-05 | Compile complete data dictionary with column definitions and types | DOCUMENTATION |


**Acceptance Criteria:**
* All domain entities identified with explicit primary keys and data types
* Data dictionary documented

**Deliverables:**
* Data Dictionary in docs/database/data-dictionary.md

---
### AYU-DB-002 – Conceptual & Logical Entity-Relationship Diagram (ERD)

**Description:** Design the comprehensive ERD illustrating all entities, cardinality (1:1, 1:N, N:M), foreign key paths, and domain boundaries.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-002-01 | Draw ERD for Identity, RBAC, and Organization tenancy | DATABASE |
| AYU-DB-002-02 | Draw ERD for Regulatory Consultancy, Documents, and Case files | DATABASE |
| AYU-DB-002-03 | Draw ERD for Product Catalogue, Inventory, and Marketplace | DATABASE |
| AYU-DB-002-04 | Draw ERD for B2B RFQ, Orders, Payments, and Invoicing | DATABASE |
| AYU-DB-002-05 | Synthesize complete unified ERD in Mermaid | DATABASE |


**Acceptance Criteria:**
* ERD rendered with clear cardinality and foreign key relationships
* No orphaned entities or circular cascades

**Deliverables:**
* Unified ERD in docs/database/entity-relationship-diagram.md

---
### AYU-DB-003 – Primary Keys, Foreign Keys & Referential Integrity

**Description:** Define explicit primary key strategies (UUID v4), referential action cascades (Cascade, Restrict, SetNull), and foreign key constraints.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-003-01 | Standardize UUID v4 primary keys across all domain entities | DATABASE |
| AYU-DB-003-02 | Define referential actions: Restrict deletion on active cases, orders, and products | DATABASE |
| AYU-DB-003-03 | Define cascade delete only for owned dependent items (OrderItems, VariantImages) | DATABASE |


**Acceptance Criteria:**
* Referential integrity rules documented for all entity relationships
* Data corruption scenarios prevented

**Deliverables:**
* Referential Integrity Spec in docs/database/referential-integrity.md

---
### AYU-DB-004 – Performance Indexing & Query Optimization Strategy

**Description:** Plan explicit PostgreSQL B-tree, GiST, and compound indexes to support high-throughput lookups, filtering, and multi-tenant isolation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-004-01 | Define indexes on all foreign key columns (organization_id, user_id, product_id) | DATABASE |
| AYU-DB-004-02 | Define compound search indexes [organization_id, status, created_at] | DATABASE |
| AYU-DB-004-03 | Define unique business constraints (e.g. sku per organization, license_number) | DATABASE |


**Acceptance Criteria:**
* Every query path covered by an index
* Unique constraints enforced at the database level

**Deliverables:**
* Indexing Strategy in docs/database/indexing-strategy.md

---
### AYU-DB-005 – Enum Registry & Value Constraint Types

**Description:** Catalog all PostgreSQL enum types for lifecycle statuses, AYUSH product categories, document types, and roles.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-005-01 | Define UserRole, OrgType, VerificationStatus enums | DATABASE |
| AYU-DB-005-02 | Define RegulatoryServiceType, CaseStatus, QuotationStatus enums | DATABASE |
| AYU-DB-005-03 | Define AyushCategory (Classical, Proprietary, Siddha, Unani, Homeopathy) enums | DATABASE |
| AYU-DB-005-04 | Define OrderStatus, PaymentStatus, RfqStatus enums | DATABASE |


**Acceptance Criteria:**
* All enums defined in Prisma schema and mirrored in @ayursetu/types
* Naming conventions respected

**Deliverables:**
* Enum Registry in docs/database/enum-registry.md

---
### AYU-DB-006 – Database Normalization & Data Integrity Rules

**Description:** Verify 3rd Normal Form (3NF) compliance across all transactional tables while identifying controlled denormalizations for reporting performance.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-006-01 | Audit schema for 3NF compliance and eliminate transitive dependencies | DATABASE |
| AYU-DB-006-02 | Design intentional denormalizations (e.g. historical price snapshot on OrderItem) | DATABASE |
| AYU-DB-006-03 | Specify check constraints for positive quantities, percentages, and prices | DATABASE |


**Acceptance Criteria:**
* 3NF compliance verified across all domain entities
* Historical price immutability guaranteed on orders

**Deliverables:**
* Normalization Review in docs/database/normalization-audit.md

---
### AYU-DB-007 – Soft-Deletion & Temporal Audit Trail Strategy

**Description:** Define soft-delete mechanics (deleted_at timestamp) and immutable audit log architecture for regulatory trace-ability.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-007-01 | Specify deleted_at pattern for recoverable entities (Products, Users, Documents) | DATABASE |
| AYU-DB-007-02 | Design AuditLog table schema: entity, entity_id, action, actor_id, changes (JSONB) | DATABASE |
| AYU-DB-007-03 | Define data retention and automated purging rules | DATABASE |


**Acceptance Criteria:**
* AuditLog table schema supports complete diff history
* Soft-delete filtering standardized

**Deliverables:**
* Audit & Deletion Strategy in docs/database/audit-deletion-strategy.md

---
### AYU-DB-008 – Transaction Isolation & Concurrency Control

**Description:** Define PostgreSQL transaction isolation levels (Read Committed, Repeatable Read) and optimistic concurrency locking.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-008-01 | Configure default transaction isolation and statement timeouts | DATABASE |
| AYU-DB-008-02 | Implement version integer column for optimistic concurrency in Inventory and RFQ | DATABASE |


**Acceptance Criteria:**
* Concurrency controls prevent race conditions in inventory deduction and quotation acceptance

**Deliverables:**
* Concurrency Control Spec in docs/database/concurrency-control.md

---
### AYU-DB-009 – Comprehensive Prisma Schema Implementation

**Description:** Author the production-ready Prisma schema in prisma/schema.prisma incorporating all models, relations, indexes, and enums.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-001
* AYU-DB-002
* AYU-DB-003
* AYU-DB-004
* AYU-DB-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-009-01 | Draft Identity, User, and Organization Prisma models | DATABASE |
| AYU-DB-009-02 | Draft Regulatory Service, Case, and Document Prisma models | DATABASE |
| AYU-DB-009-03 | Draft Product, Category, Brand, and Inventory Prisma models | DATABASE |
| AYU-DB-009-04 | Draft RFQ, Quotation, Order, Payment, and Invoice Prisma models | DATABASE |
| AYU-DB-009-05 | Validate schema syntax using npx prisma validate | DATABASE |


**Acceptance Criteria:**
* Prisma schema compiles with 0 errors
* All models conform to database naming conventions

**Deliverables:**
* Updated prisma/schema.prisma

---
### AYU-DB-010 – Migration Pipeline & Verification Strategy

**Description:** Establish the migration generation, review, and zero-downtime execution pipeline.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-010-01 | Generate initial baseline migration using prisma migrate dev | DATABASE |
| AYU-DB-010-02 | Verify migration SQL script against PostgreSQL 16+ | DATABASE |
| AYU-DB-010-03 | Document rollback and troubleshooting runbook | DEVOPS |


**Acceptance Criteria:**
* Initial migration applies cleanly on fresh PostgreSQL database
* Prisma Client regenerates successfully

**Deliverables:**
* Prisma migration SQL files in prisma/migrations/

---
### AYU-DB-011 – Database Seeding & Mock Factory Architecture

**Description:** Create idempotent database seed scripts in prisma/seed.ts for core categories, permissions, test users, and regulatory services.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-011-01 | Seed standard AYUSH product categories (Ayurveda, Yoga/Naturopathy, Unani, Siddha, Homeopathy) | DATABASE |
| AYU-DB-011-02 | Seed atomic permissions and default role mappings | DATABASE |
| AYU-DB-011-03 | Seed standard regulatory services (Manufacturing License, Loan License, GMP Review, Claims Review) | DATABASE |
| AYU-DB-011-04 | Seed demo accounts: Super Admin, Manufacturer, Distributor, Consultant, Customer | DATABASE |


**Acceptance Criteria:**
* npm run db:seed executes idempotently without duplicate key errors
* Demo data represents realistic AYUSH entities

**Deliverables:**
* Idempotent seed script in prisma/seed.ts

---
