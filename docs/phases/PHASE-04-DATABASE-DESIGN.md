# PHASE 04 – Database Architecture & Prisma Schema

**Phase Number:** 04  
**Status:** COMPLETED  
**Focus Areas:** DATABASE, DEVOPS  

---

## 1. Phase Overview & Objectives

This phase models, documents, and implements the centralized relational database schema using Prisma ORM and PostgreSQL 16+. It captures all domain entities, progressive verification statuses, B2B wholesale pricing tiers, multi-item RFQs, 10-stage regulatory cases, and immutable audit logs.

---

## 2. Parallel Development Strategy

* **Schema-First Engineering:** The Prisma schema serves as the single source of truth for both backend type generation and client DTO contracts.
* **Migration Integrity:** All database migrations are reversible, tracked in version control, and validated against seed datasets before service implementation begins.

---

## 3. Tasks & Subtasks Breakdown

### AYU-DB-001 – Domain Entity Identification & Data Dictionary

**Description:** Identify all database entities across Identity, Organizations, Regulatory, Documents, Marketplace, B2B, Orders, and Administration, documenting every column, constraint, and default value.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-REQ-004
* AYU-ARCH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-001-01 | Define Identity & Organization entities (User, Session, Organization, OrganizationMember, Role, Permission) | DATABASE |
| AYU-DB-001-02 | Define Regulatory entities (RegulatoryService, RegulatoryApplication, RegulatoryCase, CaseActivity, CaseQuotation) | DATABASE |
| AYU-DB-001-03 | Define Document Vault entities (Document, DocumentVersion, DocumentAudit, VerificationSubmission) | DATABASE |
| AYU-DB-001-04 | Define Product & Marketplace entities (Category, Brand, Product, ProductVariant, BatchCOA, Review, ComparisonTray) | DATABASE |
| AYU-DB-001-05 | Define B2B & Wholesale entities (WholesalePriceTier, RFQ, RFQItem, SupplierQuote, PurchaseOrder, ProductionMilestone) | DATABASE |
| AYU-DB-001-06 | Define Commerce & Finance entities (Cart, CartItem, Order, OrderItem, Payment, PayoutSettlement, AuditLog) | DATABASE |

**Acceptance Criteria:**
* Complete data dictionary documented with PostgreSQL column types, nullability, unique constraints, and foreign key relations
* All entities aligned with prototype business logic and statutory requirements

**Deliverables:**
* Data Dictionary in docs/database/data-dictionary.md

---
### AYU-DB-002 – Conceptual & Logical Entity-Relationship Diagram (ERD)

**Description:** Design the comprehensive ERD illustrating all entities, cardinality (1:1, 1:N, N:M), foreign key paths, and domain boundaries.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-002-01 | Model ERD for Identity, RBAC, and Multi-Tenant Organization tenancy | DATABASE |
| AYU-DB-002-02 | Model ERD for Regulatory Consultancy, 10-Stage Case State Machine, and Client Document Vault | DATABASE |
| AYU-DB-002-03 | Model ERD for 8-Category Product Catalogue, Classical Citations, Variants, and Batch COAs | DATABASE |
| AYU-DB-002-04 | Model ERD for B2B Wholesale Pricing Tiers, Multi-Item RFQ Builder, and Supplier Quotes | DATABASE |
| AYU-DB-002-05 | Model ERD for 5-Stage Order Fulfillment, Razorpay Payments, Escrow, and Seller Payouts | DATABASE |
| AYU-DB-002-06 | Synthesize unified ERD in Mermaid syntax with domain boundary annotations | DATABASE |

**Acceptance Criteria:**
* Unified ERD rendered in Mermaid with zero ambiguous cardinality relationships
* Foreign key cascades and deletion constraints explicitly specified

**Deliverables:**
* Unified ERD document in docs/database/entity-relationship-diagram.md

---
### AYU-DB-003 – Identity, Authentication & Tenancy Prisma Models

**Description:** Implement the Prisma schema models for users, sessions, password reset tokens, OTP verifications, and multi-tenant organization memberships.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-003-01 | Implement User model (UUID, email, phone, passwordHash, platformRole, status, emailVerified, phoneVerified) | DATABASE |
| AYU-DB-003-02 | Implement Organization model (UUID, legalName, tradeName, constitution, panNumber, gstin, verifiedLevel, verifiedBadge) | DATABASE |
| AYU-DB-003-03 | Implement OrganizationMember model with compound unique key (userId, organizationId) and role enum | DATABASE |
| AYU-DB-003-04 | Implement UserSession and RefreshToken models with family tracking and revoked status | DATABASE |
| AYU-DB-003-05 | Implement OtpVerification model with expiration timestamp, attempts counter, and rate limit tracking | DATABASE |
| AYU-DB-003-06 | Define Prisma enums for PlatformRole, OrgRole, BusinessConstitution, and UserStatus | DATABASE |

**Acceptance Criteria:**
* Prisma models compile without schema errors
* Migration generated and verified on local PostgreSQL instance

**Deliverables:**
* Prisma schema definitions in apps/api/prisma/schema.prisma

---
### AYU-DB-004 – Regulatory Consultancy & Document Vault Prisma Models

**Description:** Implement Prisma models for the 6 core regulatory services, 10-stage cases, quotations, fee breakdown, and document vaults.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-004-01 | Implement RegulatoryService model (code, title, description, baseFee, govtFeeEstimate, turnaroundDays) | DATABASE |
| AYU-DB-004-02 | Implement RegulatoryApplication model (referenceNo, applicantId, organizationId, serviceId, status, intakeData) | DATABASE |
| AYU-DB-004-03 | Implement RegulatoryCase model with 10-stage status enum, assignedConsultantId, and SLA deadline timestamps | DATABASE |
| AYU-DB-004-04 | Implement CaseActivity and CaseQuotation models for audit trails, fee breakdown, and milestone payment tracking | DATABASE |
| AYU-DB-004-05 | Implement Document and DocumentVersion models with S3 storage keys, mimeType, checksum, and verification status | DATABASE |
| AYU-DB-004-06 | Implement DocumentAudit model tracking viewerId, action, IP address, and timestamp | DATABASE |

**Acceptance Criteria:**
* 10-stage case lifecycle and 6 core regulatory services represented in schema
* Document versioning models support immutable historical revisions

**Deliverables:**
* Regulatory schema additions in apps/api/prisma/schema.prisma

---
### AYU-DB-005 – Product Catalogue, Formulation & Inventory Prisma Models

**Description:** Implement Prisma models for categories, products, formulations, classical citations, Schedule E1 flags, and inventory.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-005-01 | Implement Category model supporting the 8 core Ayurvedic categories and hierarchical nesting | DATABASE |
| AYU-DB-005-02 | Implement Product model with classical reference text, Latin binomials, formulation type, and Schedule E1 flag | DATABASE |
| AYU-DB-005-03 | Implement ProductVariant model for packaging sizes (e.g. 100ml, 200ml, 500g), SKU codes, and barcodes | DATABASE |
| AYU-DB-005-04 | Implement BatchCOA model for lab analysis reports (heavy metals, microbiological, pesticide residues) | DATABASE |
| AYU-DB-005-05 | Implement InventoryItem model supporting multi-warehouse stock levels and reorder alerts | DATABASE |
| AYU-DB-005-06 | Implement ProductModerationLog model capturing compliance officer remarks and rejection reasons | DATABASE |

**Acceptance Criteria:**
* Models enforce Schedule E1 poison flagging and classical pharmacopeia citations
* Variant and batch COA relationships verified with proper foreign key cascades

**Deliverables:**
* Product catalogue schema additions in apps/api/prisma/schema.prisma

---
### AYU-DB-006 – B2B Wholesale Pricing, RFQ & Procurement Prisma Models

**Description:** Implement Prisma models for wholesale pricing tiers, 5× MOQ bulk discount calculations, multi-item RFQ tenders, and supplier bids.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-006-01 | Implement WholesalePriceTier model (minQuantity, unitPrice, bulkDiscountPercentage: 8%) | DATABASE |
| AYU-DB-006-02 | Implement RFQ model (referenceNo: AS-RFQ-YYYY-XXXX, buyerOrgId, status, targetDeliveryDate, paymentTerms) | DATABASE |
| AYU-DB-006-03 | Implement RFQItem model linking productVariantId, requestedQuantity, targetPrice, and custom packaging specs | DATABASE |
| AYU-DB-006-04 | Implement SupplierQuote model (supplierOrgId, rfqId, unitPrice, leadTimeDays, validityDate, status) | DATABASE |
| AYU-DB-006-05 | Implement PurchaseOrder model linking accepted quote, formal terms, GST breakup, and digital signature hash | DATABASE |
| AYU-DB-006-06 | Implement ProductionMilestone model tracking stage (Raw Material, Batching, QC Lab, e-Way Bill, Dispatch) | DATABASE |

**Acceptance Criteria:**
* Schema models support wholesale tiered discounting and multi-item RFQ cart (st.quote)
* RFQ bidding, evaluation, and Purchase Order generation structures codified

**Deliverables:**
* B2B schema additions in apps/api/prisma/schema.prisma

---
### AYU-DB-007 – Orders, Commerce, Escrow & Payment Prisma Models

**Description:** Implement Prisma models for shopping carts, 5-stage order fulfillment, Razorpay transactions, escrow, and seller payouts.

**Priority:** CRITICAL

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-005
* AYU-DB-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-007-01 | Implement Cart and CartItem models supporting guest carts and 15-minute stock reservation locks | DATABASE |
| AYU-DB-007-02 | Implement Order model with 5-stage status enum (ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED) | DATABASE |
| AYU-DB-007-03 | Implement OrderItem model capturing unitPrice, taxAmount (GST 5%/12%/18%), and allocated batchNumber | DATABASE |
| AYU-DB-007-04 | Implement Payment model tracking Razorpay orderId, paymentId, signatureHash, and status | DATABASE |
| AYU-DB-007-05 | Implement EscrowHold and PayoutSettlement models tracking T+3 seller payouts, platform commission, and GST ITC | DATABASE |
| AYU-DB-007-06 | Implement OrderTrackingEvent model recording AWB number, courier updates, and timestamped milestone events | DATABASE |

**Acceptance Criteria:**
* 5-stage order fulfillment lifecycle and Razorpay payment tracking fully represented
* Financial models enforce exact GST and commission arithmetic

**Deliverables:**
* Commerce and payment schema additions in apps/api/prisma/schema.prisma

---
### AYU-DB-008 – Database Constraints, Check Enums & Referential Integrity

**Description:** Codify PostgreSQL check constraints, unique constraints, and foreign key deletion rules in raw SQL migrations.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-008-01 | Add CHECK constraint on products table: stock >= 0 to prevent inventory overselling | DATABASE |
| AYU-DB-008-02 | Add CHECK constraints on PAN and GSTIN regex formats | DATABASE |
| AYU-DB-008-03 | Configure ON DELETE RESTRICT on audit logs, orders, and regulatory documents to prevent accidental data loss | DATABASE |
| AYU-DB-008-04 | Configure ON DELETE CASCADE on non-critical child records (e.g. cart items, session tokens) | DATABASE |
| AYU-DB-008-05 | Verify referential integrity with automated constraint violation test scripts | DATABASE |

**Acceptance Criteria:**
* Raw SQL migration adds all domain check constraints
* Database rejects negative stock and malformed PAN/GSTIN strings

**Deliverables:**
* SQL migration scripts in apps/api/prisma/migrations/

---
### AYU-DB-009 – High-Performance Indexes & Full-Text Search

**Description:** Create optimized B-tree, GIN, and composite indexes to support high-throughput catalog browsing and administrative filtering.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-009-01 | Create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering | DATABASE |
| AYU-DB-009-02 | Create PostgreSQL GIN index on product names, Latin binomials, and ingredient arrays for full-text search | DATABASE |
| AYU-DB-009-03 | Create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline) | DATABASE |
| AYU-DB-009-04 | Create index on audit_logs(actor_id, target_resource, created_at DESC) for forensic filtering | DATABASE |
| AYU-DB-009-05 | Benchmark query execution plans (EXPLAIN ANALYZE) ensuring index scans under 5ms on 100k rows | DATABASE |

**Acceptance Criteria:**
* GIN and B-Tree indexes created and verified with EXPLAIN ANALYZE
* Query latency for catalogue search and case queue is sub-10ms

**Deliverables:**
* Index definitions in apps/api/prisma/migrations/

---
### AYU-DB-010 – Comprehensive Database Seeding Engine

**Description:** Build realistic development and testing seed scripts populated with authentic Ayurvedic data, prototype records, and test personas.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-010-01 | Seed the 8 Ayurvedic categories with descriptions, iconography, and classical citations | DATABASE |
| AYU-DB-010-02 | Seed the 6 Core Regulatory Services with baseline fees, government fees, and turnaround times | DATABASE |
| AYU-DB-010-03 | Seed test user personas: Dr. Vikram Patel, Ananya Sharma, Rajesh Gupta, Priya Nair, Ramesh Menon, Admin | DATABASE |
| AYU-DB-010-04 | Seed verified manufacturer organizations with Level 3 status and sample Form 25D license documents | DATABASE |
| AYU-DB-010-05 | Seed 20+ realistic Ayurvedic products across all 8 categories with MOQ tiers, Latin names, and batch COAs | DATABASE |
| AYU-DB-010-06 | Implement idempotent seed execution (npm run db:seed) with clean database wipe option | DATABASE |

**Acceptance Criteria:**
* Idempotent seed script populates full prototype dataset in under 5 seconds
* Test accounts and sample products fully browsable immediately after seeding

**Deliverables:**
* Seed scripts in apps/api/prisma/seed.ts

---
### AYU-DB-011 – Prisma Migrations & CI/CD Pipeline Integration

**Description:** Establish the automated database migration pipeline for development, staging, and production environments with zero downtime.

**Priority:** HIGH

**Status:** COMPLETED

**Dependencies:**
* AYU-DB-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DB-011-01 | Configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json | DATABASE |
| AYU-DB-011-02 | Configure GitHub Actions CI workflow to validate Prisma schema formatting, linting, and test migrations | DEVOPS |
| AYU-DB-011-03 | Implement migration drift detection command in CI | DEVOPS |
| AYU-DB-011-04 | Document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames) | DOCUMENTATION |
| AYU-DB-011-05 | Conduct database architecture review and formal sign-off | DATABASE |

**Acceptance Criteria:**
* CI pipeline verifies Prisma schema formatting and runs migrations on isolated PostgreSQL container
* Zero-downtime migration guidelines documented

**Deliverables:**
* CI database workflow in .github/workflows/database.yml
