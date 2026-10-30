# PHASE 13 – B2B Wholesale & RFQ

**Phase Number:** 13  
**Status:** BACKLOG  
**Focus Areas:** B2B, WHOLESALE, RFQ  

---

## 1. Phase Overview & Objectives

This phase addresses critical commerce, operational administration, quality verification, and technical readiness required for the AyurSetu platform.

---

## 2. Parallel Development Strategy

* **Full-Stack Execution:** Backend services, database state machines, and frontend admin/web interfaces are constructed in parallel.
* **Continuous Testing:** Every task mandates automated unit, integration, and security test coverage.
* **Release Readiness:** Operations and DevOps tasks ensure that the built platform can be packaged, configured, and deployed cleanly.

---

## 3. Tasks & Subtasks Breakdown

### AYU-B2B-001 – B2B Wholesale Catalogue & Tiered Pricing

**Description:** Implement B2B wholesale pricing tables with tiered volume discount brackets (e.g. 50-100 units @ 15% off, 100-500 @ 25% off) gated to verified distributors.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-004
* AYU-RBAC-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-001-01 | Implement TieredPricing entity and DTOs in database and API | BACKEND |
| AYU-B2B-001-02 | Implement WholesaleCatalogueService filtering listings with wholesale terms | BACKEND |
| AYU-B2B-001-03 | Build TieredPricingTable editor in seller product manager in apps/web | FRONTEND |
| AYU-B2B-001-04 | Build WholesalePricingCard on PDP visible to verified distributors | FRONTEND |
| AYU-B2B-001-05 | Integrate wholesale pricing with user verification status check | INTEGRATION |
| AYU-B2B-001-06 | Write tests verifying unverified users cannot view wholesale tiers | TESTING |


**Acceptance Criteria:**
* Tiered discounts calculate accurately based on order volume
* Gated strictly to VERIFIED distributors

**Deliverables:**
* Wholesale pricing API
* Tiered pricing editor UI
* Gated pricing card
* Tests

---
### AYU-B2B-002 – Minimum Order Quantity (MOQ) & Bulk Packaging Rules

**Description:** Implement MOQ validation, master carton packaging rules, and sample request restrictions for wholesale items.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-002-01 | Add moq and masterCartonUnits columns to ProductVariant model | BACKEND |
| AYU-B2B-002-02 | Implement validation enforcing quantity >= MOQ and multiples of packaging units | BACKEND |
| AYU-B2B-002-03 | Build BulkQuantitySelector with increment steps and MOQ warning badges in apps/web | FRONTEND |
| AYU-B2B-002-04 | Integrate MOQ validation with cart and RFQ flows | INTEGRATION |
| AYU-B2B-002-05 | Write unit tests for MOQ boundary conditions | TESTING |


**Acceptance Criteria:**
* Adding fewer units than MOQ triggers validation error
* Increments snap to carton quantities

**Deliverables:**
* MOQ validation logic
* BulkQuantitySelector UI component
* Unit tests

---
### AYU-B2B-003 – Request for Quotation (RFQ) Creation Workflow

**Description:** Implement RFQ creation wizard allowing distributors to request customized formulations, private label packaging, or bulk volumes.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-003-01 | Define CreateRfqDto (targetPrice, targetDeliveryDate, specs, items) | BACKEND |
| AYU-B2B-003-02 | Implement RfqService.create generating RFQ number (AYU-RFQ-YYYY-XXXX) | BACKEND |
| AYU-B2B-003-03 | Build RfqCreationWizard in apps/web with item builder and specification upload | FRONTEND |
| AYU-B2B-003-04 | Connect RFQ wizard to API and verify status defaults to OPEN | INTEGRATION |
| AYU-B2B-003-05 | Write unit and integration tests for RFQ creation | TESTING |


**Acceptance Criteria:**
* Distributor can specify multiple items with desired batch sizes
* Generates unique RFQ tracking code

**Deliverables:**
* RFQ API endpoints
* RFQ creation wizard in apps/web
* Test suite

---
### AYU-B2B-004 – Supplier RFQ Matching & Broadcast Engine

**Description:** Implement matching engine broadcasting RFQs to verified AYUSH manufacturers capable of fulfilling the requested category and volume.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-004-01 | Implement RfqMatchingService finding qualified manufacturers based on licenses and categories | BACKEND |
| AYU-B2B-004-02 | Implement SupplierRfqInbox endpoint returning broadcasted opportunities | BACKEND |
| AYU-B2B-004-03 | Build SupplierRfqInboxPage with filters and bidding deadline timers in apps/web | FRONTEND |
| AYU-B2B-004-04 | Integrate RFQ broadcast with in-app notification alerts | INTEGRATION |
| AYU-B2B-004-05 | Write tests verifying only verified manufacturers receive broadcasts | TESTING |


**Acceptance Criteria:**
* Matches manufacturers by license category (e.g. Classical vs Proprietary)
* Deadline countdown rendered

**Deliverables:**
* Matching service API
* Supplier RFQ inbox UI
* Matching algorithm tests

---
### AYU-B2B-005 – Supplier Quotation Submission & Cost Breakdown

**Description:** Implement quotation submission for suppliers detailing unit price, batch lead time, packaging fees, delivery terms (Incoterms), and validity date.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-005-01 | Define SubmitQuoteDto with itemized pricing, lead time, and validUntil | BACKEND |
| AYU-B2B-005-02 | Implement RfqService.submitQuote with duplicate quote prevention | BACKEND |
| AYU-B2B-005-03 | Build SupplierQuoteForm in apps/web with item-level cost calculator | FRONTEND |
| AYU-B2B-005-04 | Connect quote form to API and verify status changes to QUOTE_SUBMITTED | INTEGRATION |
| AYU-B2B-005-05 | Write unit tests for quote submission and validation rules | TESTING |


**Acceptance Criteria:**
* Suppliers can provide detailed cost breakdowns
* Quote validity date enforced

**Deliverables:**
* Supplier quotation API
* Quotation submission form
* Quote validation tests

---
### AYU-B2B-006 – Quotation Revision & Counter-offer Negotiation

**Description:** Implement revision cycle allowing buyers to request adjustments (lower price, faster lead time) and suppliers to counter-propose.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-006-01 | Implement QuoteRevisionsService recording negotiation rounds (v1, v2, v3) | BACKEND |
| AYU-B2B-006-02 | Build NegotiationMessageThread in apps/web with counter-offer inputs | FRONTEND |
| AYU-B2B-006-03 | Integrate negotiation thread with API and test revision history display | INTEGRATION |
| AYU-B2B-006-04 | Write tests verifying revision history preservation and quote status updating | TESTING |


**Acceptance Criteria:**
* Maintains complete audit history of all counter-proposals
* Both parties notified on new counter-offer

**Deliverables:**
* Quote revision API
* Negotiation thread UI component
* Test suite

---
### AYU-B2B-007 – Multi-Supplier Quotation Comparison Matrix

**Description:** Build side-by-side comparison matrix allowing buyers to compare bids from multiple suppliers on price, lead time, and seller ratings.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-007-01 | Implement RfqController.getComparisonMatrix endpoint returning normalized bids | BACKEND |
| AYU-B2B-007-02 | Build ComparisonMatrixTable in apps/web highlighting lowest price and fastest delivery | FRONTEND |
| AYU-B2B-007-03 | Integrate matrix with AcceptQuote action button | INTEGRATION |
| AYU-B2B-007-04 | Write tests verifying matrix data normalization | TESTING |


**Acceptance Criteria:**
* Side-by-side comparison table clearly displays best value and delivery metrics
* One-click bid selection

**Deliverables:**
* Comparison matrix API
* ComparisonMatrixTable UI component
* Tests

---
### AYU-B2B-008 – B2B Purchase Order (PO) Generation & Acceptance

**Description:** Implement automated Purchase Order generation upon quote acceptance with binding terms, payment milestones, and digital signature.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-008-01 | Implement PurchaseOrderService creating PO from accepted quotation | BACKEND |
| AYU-B2B-008-02 | Build PurchaseOrderDetailView with milestone payment schedule in apps/web | FRONTEND |
| AYU-B2B-008-03 | Build SupplierPoAcceptModal allowing manufacturer confirmation | FRONTEND |
| AYU-B2B-008-04 | Connect PO workflow to API and verify status moves to PO_ISSUED -> PO_ACCEPTED | INTEGRATION |
| AYU-B2B-008-05 | Write tests verifying quotation acceptance closes competing bids | TESTING |


**Acceptance Criteria:**
* Accepting one bid automatically declines competing quotations
* Generates formal Purchase Order document

**Deliverables:**
* PO generation API
* PO detail view UI
* Supplier acceptance modal
* Tests

---
### AYU-B2B-009 – B2B Milestone-based Order Tracking

**Description:** Implement milestone tracking for wholesale production: Raw Material Sourcing -> Batch Manufacturing -> Quality Testing (COA) -> Dispatch.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-009-01 | Implement ProductionMilestonesService updating batch production stages | BACKEND |
| AYU-B2B-009-02 | Build MilestoneTrackerStepper component in apps/web displaying batch stages | FRONTEND |
| AYU-B2B-009-03 | Build UpdateMilestoneModal in seller portal with COA upload requirement | FRONTEND |
| AYU-B2B-009-04 | Integrate milestone tracking with notification alerts | INTEGRATION |
| AYU-B2B-009-05 | Write tests verifying COA upload is mandatory before marking Quality Testing complete | TESTING |


**Acceptance Criteria:**
* Batch milestone transitions require proof documents where applicable
* Buyer tracked in real time

**Deliverables:**
* Milestone tracking API
* MilestoneStepper UI component
* Update modal
* Tests

---
