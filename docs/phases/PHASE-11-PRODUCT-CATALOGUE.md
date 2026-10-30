# PHASE 11 – Product Catalogue & Verification

**Phase Number:** 11  
**Status:** BACKLOG  
**Focus Areas:** PRODUCTS, CATALOGUE, MODERATION  

---

## 1. Phase Overview & Objectives

This phase delivers key functional capabilities for AyurSetu, establishing parallel execution paths across backend services, frontend applications, API contracts, and quality verification.

---

## 2. Parallel Development Strategy

* **API Contract Alignment:** Backend DTOs and frontend client interfaces are aligned via `@ayursetu/types` and `@ayursetu/validations`.
* **Parallel Workstreams:**
  * **Backend Team:** Delivers controllers, services, Prisma queries, and unit tests.
  * **Frontend Team:** Delivers screens, forms, tables, and mock integration states.
* **Continuous Integration:** Automated Jest tests and Playwright/Supertest integration tests ensure zero regressions upon merge.

---

## 3. Tasks & Subtasks Breakdown

### AYU-PROD-001 – Category & Subcategory Taxonomy Management

**Description:** Implement hierarchical category taxonomy for AYUSH products: Classical Ayurveda (Asava, Arishta, Churna, Bhasma, Taila), Proprietary Formulations, Herbal Supplements.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-001-01 | Implement CategoriesController and Service with parent-child tree queries | BACKEND |
| AYU-PROD-001-02 | Build CategoryManagementDesk in apps/admin with category tree viewer and drag-drop reordering | FRONTEND |
| AYU-PROD-001-03 | Connect category management to API and seed default AYUSH taxonomy | INTEGRATION |
| AYU-PROD-001-04 | Write unit tests for category hierarchy traversal and slug generation | TESTING |


**Acceptance Criteria:**
* Nested categories supported up to 3 levels
* Unique slug enforced per category level

**Deliverables:**
* Category taxonomy API
* Category tree UI
* Taxonomy seed data
* Tests

---
### AYU-PROD-002 – Brand Registration & Manufacturer Authorization

**Description:** Implement brand registry allowing verified manufacturers and brand owners to register brands and upload trademark certificates.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-001
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-002-01 | Implement BrandsController CRUD endpoints with organization ownership check | BACKEND |
| AYU-PROD-002-02 | Build BrandManagementPage in apps/web allowing brands creation and logo upload | FRONTEND |
| AYU-PROD-002-03 | Build BrandModerationDesk in apps/admin for vetting brand trademarks | FRONTEND |
| AYU-PROD-002-04 | Connect brand creation to API and test admin approval | INTEGRATION |
| AYU-PROD-002-05 | Write tests verifying brand uniqueness and organization isolation | TESTING |


**Acceptance Criteria:**
* Only approved brands can be selected during product listing
* Brand logo and trademark details captured

**Deliverables:**
* Brand API module
* Brand management UI
* Admin moderation desk
* Tests

---
### AYU-PROD-003 – Product Creation & AYUSH Formulation Attributes

**Description:** Implement product creation wizard capturing formulation details: AYUSH category, classical text reference, indications, contraindications, dosage, and active botanical ingredients.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-003-01 | Define CreateProductDto with AYUSH formulation fields, ingredients list, and dosage | BACKEND |
| AYU-PROD-003-02 | Implement ProductsService.create and ProductsController endpoints | BACKEND |
| AYU-PROD-003-03 | Build ProductCreationWizard in apps/web with rich formulation form and ingredient repeater | FRONTEND |
| AYU-PROD-003-04 | Connect wizard to API and support draft saving | INTEGRATION |
| AYU-PROD-003-05 | Write unit tests for product creation and formulation validation | TESTING |


**Acceptance Criteria:**
* Captures botanical Latin names and classical Sanskrit formulations
* Status defaults to DRAFT

**Deliverables:**
* Product creation API
* Product creation wizard UI
* Validation test suite

---
### AYU-PROD-004 – Product Variants (SKU, Packaging, Size, Batch)

**Description:** Implement multi-variant architecture supporting packaging types (Bottle, Box, Blister), sizes (60 caps, 100ml, 500g), SKUs, and barcodes.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-004-01 | Define ProductVariant entity and DTOs with SKU, packaging, weight, dimensions | BACKEND |
| AYU-PROD-004-02 | Implement ProductsService variant CRUD with unique SKU validation per organization | BACKEND |
| AYU-PROD-004-03 | Build VariantManagerTable and modal in product editor in apps/web | FRONTEND |
| AYU-PROD-004-04 | Connect variant manager to API and test variant additions | INTEGRATION |
| AYU-PROD-004-05 | Write tests verifying SKU uniqueness and price validation | TESTING |


**Acceptance Criteria:**
* Every product must have at least one active variant
* SKU is globally unique within an organization

**Deliverables:**
* Variant management API
* Variant manager UI table
* SKU validation tests

---
### AYU-PROD-005 – Product Media Gallery & Certificate Association

**Description:** Implement media gallery for product pack shots, label artwork, Certificate of Analysis (COA), and AYUSH license linkage.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-004
* AYU-DOC-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-005-01 | Implement ProductImagesService with primary image designation and ordering | BACKEND |
| AYU-PROD-005-02 | Implement linking endpoint connecting approved Document (COA/License) to Product | BACKEND |
| AYU-PROD-005-03 | Build ProductMediaUploader with drag-and-drop ordering in apps/web | FRONTEND |
| AYU-PROD-005-04 | Integrate media uploader and test certificate linkage | INTEGRATION |
| AYU-PROD-005-05 | Write tests verifying required label artwork upload before submission | TESTING |


**Acceptance Criteria:**
* Product requires at least one primary image and front/back label artwork before moderation submission

**Deliverables:**
* Product media API
* Image gallery uploader UI
* Certificate linkage tests

---
### AYU-PROD-006 – Product Classification & Compliance Pre-Check

**Description:** Implement automated compliance pre-check scanning product claims and ingredients against banned or restricted substance lists.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-006-01 | Implement compliance rules engine scanning for Schedule E1 heavy metals and restricted herbs | BACKEND |
| AYU-PROD-006-02 | Build CompliancePreCheckCard in product wizard displaying warning flags and recommendations | FRONTEND |
| AYU-PROD-006-03 | Connect pre-check engine to product save action | INTEGRATION |
| AYU-PROD-006-04 | Write unit tests validating banned ingredient detection | TESTING |


**Acceptance Criteria:**
* Flags Schedule E1 ingredients requiring explicit poison label warnings
* Provides instant feedback to seller

**Deliverables:**
* Compliance check API
* Pre-check feedback UI
* Ingredient detection tests

---
### AYU-PROD-007 – Product Moderation & Compliance Approval Desk

**Description:** Build back-office product moderation desk in apps/admin for regulatory moderators to verify label claims, approve or reject listings.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-005
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-007-01 | Implement ProductsController moderation endpoints (submitForReview, approve, reject) | BACKEND |
| AYU-PROD-007-02 | Build ProductModerationDesk in apps/admin with pending queue and label zoom inspector | FRONTEND |
| AYU-PROD-007-03 | Build ProductModerationModal for logging review notes and approval | FRONTEND |
| AYU-PROD-007-04 | Connect moderation desk to API and verify status transitions | INTEGRATION |
| AYU-PROD-007-05 | Write tests verifying unapproved products cannot be listed on marketplace | TESTING |


**Acceptance Criteria:**
* Product moves from PENDING_REVIEW to APPROVED or REJECTED
* Moderation notes saved in product history

**Deliverables:**
* Moderation API endpoints
* Admin moderation desk UI
* Moderation review modal
* Tests

---
### AYU-PROD-008 – Product Publishing, Archival & Deprecation Lifecycle

**Description:** Implement publishing toggle, seasonal de-listing, archival, and soft-deletion for product listings.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-008-01 | Implement ProductsController.publish and archive endpoints | BACKEND |
| AYU-PROD-008-02 | Build PublishToggle and ArchiveAction in seller portal in apps/web | FRONTEND |
| AYU-PROD-008-03 | Connect actions to API and verify search index visibility updates | INTEGRATION |
| AYU-PROD-008-04 | Write tests ensuring only APPROVED products can be PUBLISHED | TESTING |


**Acceptance Criteria:**
* Draft or rejected products cannot be toggled to published
* Archived products hidden from marketplace

**Deliverables:**
* Publishing API
* Publish toggle UI
* Lifecycle test suite

---
### AYU-PROD-009 – Base Inventory Foundation & Stock Allocation

**Description:** Implement inventory tracking per variant: on-hand quantity, reserved stock, backorder policies, and low-stock threshold alerts.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-PROD-009-01 | Implement InventoryService with atomic stock adjustment methods and lowStockThreshold | BACKEND |
| AYU-PROD-009-02 | Implement InventoryController endpoints (updateStock, getStockLevels, getAlerts) | BACKEND |
| AYU-PROD-009-03 | Build InventoryManagementTable in seller portal in apps/web | FRONTEND |
| AYU-PROD-009-04 | Connect inventory table to API and test live quantity updates | INTEGRATION |
| AYU-PROD-009-05 | Write tests verifying atomic stock deductions prevent negative inventory | TESTING |


**Acceptance Criteria:**
* Stock updates execute atomically
* Out-of-stock variants prevent checkout

**Deliverables:**
* Inventory API service
* Inventory table UI
* Atomic concurrency tests

---
