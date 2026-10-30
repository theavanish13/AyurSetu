# PHASE 11 – Product Catalogue & Verification

**Phase Number:** 11  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the comprehensive Ayurvedic Product Catalogue and compliance verification system. It establishes the 8-category taxonomy, classical Samhita citations, Latin binomial ingredient disclosures, automated Schedule E1 poison detection, batch COA management, and seller listing wizards.

---

## 2. Parallel Development Strategy

* **Taxonomy & Compliance First:** The 8 categories, formulation schemas, and Schedule E1 poison checking logic are finalized before building catalog screens.
* **Dual Listing & Moderation:** The seller listing wizard (apps/web) and admin product moderation queue (apps/admin) are built in parallel.

---

## 3. Tasks & Subtasks Breakdown

### AYU-CAT-001 – 8-Category Ayurvedic Product Taxonomy & Classical Citations

**Description:** Implement the 8 core product categories from the prototype with descriptions, icons, and classical Samhita authority links.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-005
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-001-01 | Seed the 8 core categories: Classical Formulations, Proprietary ASU, Single Herb Extracts, Herbal Teas, Personal Care, Medicated Oils & Ghee, Bulk Raw Botanicals, Wellness Supplements | DATABASE |
| AYU-CAT-001-02 | Implement CategoryService providing hierarchical retrieval, product count aggregation, and active filtering | BACKEND |
| AYU-CAT-001-03 | Implement ClassicalCitation schema linking products to Charaka Samhita, Sushruta Samhita, Sharangadhara, etc. | BACKEND |
| AYU-CAT-001-04 | Build CategoryGrid component in apps/web displaying all 8 categories with authentic botanical iconography | FRONTEND |
| AYU-CAT-001-05 | Build CategoryMegaMenu in public header allowing one-click browsing across categories | FRONTEND |
| AYU-CAT-001-06 | Write unit tests verifying category hierarchy and product count aggregation | TESTING |

**Acceptance Criteria:**
* All 8 categories browsable with accurate Ayurvedic subcategories and classical citations
* Category navigation accessible from header mega-menu and homepage grid

**Deliverables:**
* Category module in apps/api/src/modules/categories/ and apps/web/src/features/marketplace/

---
### AYU-CAT-002 – Product SKU, Variant & Formulation Schema

**Description:** Implement product entity schemas supporting multiple packaging variants (e.g. 60 tabs, 120 tabs, 100ml, 500g), barcodes, and Latin binomial ingredients.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-002-01 | Implement ProductDto supporting title, Ayurvedic name (Sanskrit), dosageForm, classicalReference, and directions | BACKEND |
| AYU-CAT-002-02 | Implement IngredientDto capturing botanicalName, commonName, partUsed (root, bark, leaf), and extractRatio | BACKEND |
| AYU-CAT-002-03 | Implement ProductVariantDto capturing skuCode, packSize, barcode (EAN-13), mrpPrice, and wholesaleMoq | BACKEND |
| AYU-CAT-002-04 | Enforce unique SKU code constraint across variants within each organization | BACKEND |
| AYU-CAT-002-05 | Write tests validating ingredient array validation and variant pricing constraints | TESTING |

**Acceptance Criteria:**
* Products support multiple packaging variants and detailed botanical ingredient lists
* SKU codes validated for uniqueness

**Deliverables:**
* Product models in apps/api/src/modules/products/

---
### AYU-CAT-003 – Schedule E1 Poison Ingredient Automated Check Engine

**Description:** Build the automated statutory compliance engine scanning product ingredients against the Drugs & Cosmetics Act Schedule E1 poison list.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-003-01 | Seed complete statutory Schedule E1 poison list (e.g. Aconitum ferox/Vatsanabha, Strychnos nux-vomica/Kuchla, Cannabis sativa/Bhang, Datura metel) | DATABASE |
| AYU-CAT-003-02 | Implement ScheduleE1CheckerService scanning ingredient botanical and common names during product creation | BACKEND |
| AYU-CAT-003-03 | Flag products containing Schedule E1 ingredients with isScheduleE1: true and list matching poisonous botanicals | BACKEND |
| AYU-CAT-003-04 | Mandate prominent statutory warning label: "Caution: To be taken under medical supervision only" on PDP | FRONTEND |
| AYU-CAT-003-05 | Block unmoderated public search indexing of Schedule E1 products until admin compliance clearance | BACKEND |
| AYU-CAT-003-06 | Write unit tests verifying poison detection against single herbs and complex compound formulations | TESTING |

**Acceptance Criteria:**
* Schedule E1 poisonous ingredients automatically detected with 100% accuracy
* Statutory warning labels attached to flagged products

**Deliverables:**
* Compliance engine in apps/api/src/modules/products/schedule-e1.service.ts

---
### AYU-CAT-004 – Batch Certificate of Analysis (COA) Management

**Description:** Implement batch COA document management linking laboratory test reports (heavy metals, microbes, pesticides) to product batches.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-002
* AYU-DOC-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-004-01 | Implement BatchCOA entity tracking batchNumber, mfgDate, expDate, labName, nablAccreditationNo, and testResults | BACKEND |
| AYU-CAT-004-02 | Provide presigned S3 upload for NABL laboratory test report PDFs | BACKEND |
| AYU-CAT-004-03 | Implement batch search endpoint allowing customers to verify test reports by batch number | BACKEND |
| AYU-CAT-004-04 | Build BatchCOAViewer component in PDP displaying heavy metal limits (Lead, Arsenic, Cadmium, Mercury) | FRONTEND |
| AYU-CAT-004-05 | Write tests validating batch date logic (expDate must be strictly after mfgDate) | TESTING |

**Acceptance Criteria:**
* Batch COAs link lab certificates to specific manufacturing runs
* Customers can inspect heavy metal lab test reports directly from PDP

**Deliverables:**
* Batch COA module in apps/api/src/modules/products/coa.service.ts

---
### AYU-CAT-005 – Seller Product Creation & Listing Wizard UI

**Description:** Build the multi-step product creation wizard in apps/web for manufacturers to register SKUs, ingredients, pricing, and images.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-009
* AYU-CAT-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-005-01 | Implement Step 1: Basic Info (Category, Title, Ayurvedic Sanskrit name, Classical Reference vs Proprietary) | FRONTEND |
| AYU-CAT-005-02 | Implement Step 2: Formulation & Ingredients (Dynamic ingredient adder with botanical name autocomplete) | FRONTEND |
| AYU-CAT-005-03 | Implement Step 3: Variants & Pricing (MRP, B2C price, Wholesale MOQ, 5x MOQ bulk tier, SKU codes) | FRONTEND |
| AYU-CAT-005-04 | Implement Step 4: Compliance & Label Artwork (Schedule E1 confirmation, directions, packaging artwork upload) | FRONTEND |
| AYU-CAT-005-05 | Implement Step 5: Review & Submit (Pre-scan summary, terms acceptance, submission to admin moderation queue) | FRONTEND |
| AYU-CAT-005-06 | Write Playwright test verifying product creation wizard flow and validation checks | TESTING |

**Acceptance Criteria:**
* Multi-step wizard allows manufacturers to submit complete product profiles with formulation disclosures
* Submissions routed directly to admin moderation queue

**Deliverables:**
* Listing wizard in apps/web/src/features/products/ProductWizard.tsx

---
### AYU-CAT-006 – Admin Product Moderation Queue & Claims Review UI

**Description:** Build the product moderation interface in apps/admin for compliance officers to review formulations, claims, and label artworks.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-002
* AYU-CAT-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-006-01 | Implement product moderation queue table with filters (ALL, PENDING, APPROVED, REJECTED, E1_FLAGGED) | FRONTEND |
| AYU-CAT-006-02 | Build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims | FRONTEND |
| AYU-CAT-006-03 | Highlight prohibited disease claims (Magic Remedies Act scan: diabetes cure, cancer cure, paralysis, etc.) | FRONTEND |
| AYU-CAT-006-04 | Implement approval action: sets status: ACTIVE, grants Level 4 verification, indexes product in search | BACKEND |
| AYU-CAT-006-05 | Implement rejection action: sets status: REJECTED, records specific statutory violation memo to seller | BACKEND |
| AYU-CAT-006-06 | Write Playwright tests verifying approval, rejection, and claim highlighting | TESTING |

**Acceptance Criteria:**
* Compliance officers can review and moderate product formulations before public listing
* Prohibited therapeutic claims automatically flagged for officer scrutiny

**Deliverables:**
* Moderation desk in apps/admin/src/features/moderation/

---
### AYU-CAT-007 – Inventory Tracking & Multi-Warehouse Stock Management

**Description:** Implement real-time stock tracking, multi-warehouse allocations, low-stock threshold alerts, and inventory adjustments.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-007-01 | Implement InventoryService managing stock deductions, additions, and transfers across warehouses | BACKEND |
| AYU-CAT-007-02 | Enforce atomic stock updates using PostgreSQL UPDATE ... WHERE stock >= requestedQty | BACKEND |
| AYU-CAT-007-03 | Implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units) | BACKEND |
| AYU-CAT-007-04 | Build seller InventoryDashboard in apps/web showing SKU stock levels, reserved quantities, and reorder alerts | FRONTEND |
| AYU-CAT-007-05 | Write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences | TESTING |

**Acceptance Criteria:**
* Real-time stock tracked accurately with atomic database deductions
* Low-stock warnings alert sellers before inventory is depleted

**Deliverables:**
* Inventory module in apps/api/src/modules/inventory/

---
### AYU-CAT-008 – Product Search Indexing & Meilisearch Integration

**Description:** Implement fast typo-tolerant search indexing using PostgreSQL Full-Text Search / Meilisearch across categories and Latin names.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-002
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-008-01 | Implement SearchService with searchable attributes: title, sanskritName, botanicalNames, category, brand | BACKEND |
| AYU-CAT-008-02 | Configure filterable facets: categoryId, verifiedLevel, priceRange, isScheduleE1, dosageForm | BACKEND |
| AYU-CAT-008-03 | Implement automated search index synchronization on product create, update, and status change events | BACKEND |
| AYU-CAT-008-04 | Implement instant search suggestions API (/search/suggestions?q=ashwa) with sub-20ms latency | BACKEND |
| AYU-CAT-008-05 | Write tests verifying search query precision and facet filtering accuracy | TESTING |

**Acceptance Criteria:**
* Search delivers accurate results across Sanskrit terms, Latin binomials, and commercial brand names
* Query response time is sub-20ms

**Deliverables:**
* Search service in apps/api/src/modules/search/

---
### AYU-CAT-009 – Product Moderation & Safety E2E Testing Suite

**Description:** Write comprehensive automated test suites verifying product creation, Schedule E1 detection, moderation, and inventory locks.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-003
* AYU-CAT-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-CAT-009-01 | Write test verifying that newly created products are hidden from public search until approved | TESTING |
| AYU-CAT-009-02 | Write test verifying that Schedule E1 ingredients trigger statutory warning labels automatically | TESTING |
| AYU-CAT-009-03 | Write test verifying that admin rejection prevents product listing and sends rejection memo | TESTING |
| AYU-CAT-009-04 | Write test verifying atomic stock deduction under concurrent purchase requests | TESTING |
| AYU-CAT-009-05 | Achieve >90% code coverage across product catalogue and moderation modules | TESTING |

**Acceptance Criteria:**
* 100% of product moderation and safety checks validated by tests
* Zero security or compliance regressions

**Deliverables:**
* Product tests in apps/api/test/products.e2e-spec.ts
