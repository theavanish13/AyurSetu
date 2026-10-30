# PHASE 13 – B2B Wholesale & RFQ

**Phase Number:** 13  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the B2B Wholesale, Bulk Procurement, and Request for Quotation (RFQ) business domain. It delivers wholesale catalog gating (Level 2/3 credentials), tiered MOQ pricing, the 8% volume discount on 5× MOQ from the prototype, the multi-item quote tray (`st.quote`), supplier bidding desks, side-by-side quote comparisons, and Purchase Order (PO) issuance.

---

## 2. Parallel Development Strategy

* **Pricing & Bidding APIs First:** The wholesale pricing engine, MOQ discount rules, and RFQ submission endpoints are finalized first.
* **Dual Portals:** Buyer procurement screens (`apps/web`) and manufacturer bidding desks (`apps/admin` / seller portal) are built simultaneously.

---

## 3. Tasks & Subtasks Breakdown

### AYU-B2B-001 – Wholesale Catalog Gating & Verification Check

**Description:** Implement access gating restricting wholesale pricing, bulk volume tiers, and RFQ tenders to verified businesses.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-VRF-004
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-001-01 | Implement WholesaleGatingGuard asserting caller belongs to organization with verifiedLevel >= 2 and valid GSTIN | BACKEND |
| AYU-B2B-001-02 | Display retail MSRP to unauthenticated or retail buyers with "Unlock Wholesale Pricing" modal CTA | FRONTEND |
| AYU-B2B-001-03 | Build WholesaleOnboardingModal guiding prospective distributors to upload GSTIN and Wholesale Drug Licence | FRONTEND |
| AYU-B2B-001-04 | Provide verified distributor toggle in catalog view displaying wholesale unit rates and standard MOQs | FRONTEND |
| AYU-B2B-001-05 | Write tests ensuring unverified accounts cannot view wholesale margins or initiate RFQs | TESTING |

**Acceptance Criteria:**
* Wholesale catalog margins protected behind verified business credentials
* Unverified users guided smoothly to business onboarding

**Deliverables:**
* Gating guard in apps/api/src/common/guards/wholesale-gating.guard.ts

---
### AYU-B2B-002 – Tiered Wholesale Pricing & 5x MOQ 8% Volume Discount Engine

**Description:** Implement the mathematical wholesale pricing engine applying base MOQ discounts and an additional 8% discount for 5× MOQ orders.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-001
* AYU-CAT-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-002-01 | Codify wholesale formula: Base Wholesale Price at Standard MOQ; Tier 2 (5× MOQ) = Base Wholesale Price * 0.92 (8% off) | BACKEND |
| AYU-B2B-002-02 | Implement GET /b2b/products/:id/price-tiers returning MOQ breaks, unit rates, and estimated gross savings | BACKEND |
| AYU-B2B-002-03 | Build WholesalePricingTierCard in PDP showing interactive tier buttons (Standard MOQ vs 5× Bulk Tier) | FRONTEND |
| AYU-B2B-002-04 | Enforce strict cart quantity step intervals matching minimum order quantities | FRONTEND |
| AYU-B2B-002-05 | Write unit tests verifying calculation precision and rounding according to Indian accounting standards | TESTING |
| AYU-B2B-002-06 | Verify pricing tier outputs against prototype reference benchmarks (e.g. Ashwagandha 50 units ₹349; 250 units ₹321) | TESTING |

**Acceptance Criteria:**
* Pricing calculations match prototype math with 100% precision
* 5× MOQ bulk tier provides exact 8% additional savings

**Deliverables:**
* Pricing engine in apps/api/src/modules/b2b/pricing.service.ts

---
### AYU-B2B-003 – Multi-Item RFQ Builder (st.quote) Tray & Tender Submission

**Description:** Build the persistent multi-item quote compilation tray (st.quote) and bulk RFQ tender dispatch workflow.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-002
* AYU-FE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-003-01 | Implement useQuoteStore (st.quote) in apps/web allowing users to compile multi-item quote lists | FRONTEND |
| AYU-B2B-003-02 | Build QuoteTray drawer displaying compiled items with custom requested quantity and target unit price fields | FRONTEND |
| AYU-B2B-003-03 | Implement RFQ tender submission modal with delivery pincode, target delivery date, and payment terms preferences | FRONTEND |
| AYU-B2B-003-04 | Implement POST /api/v1/b2b/rfq persisting RFQ tender with generated reference code (e.g. AS-RFQ-2026-0042) | BACKEND |
| AYU-B2B-003-05 | Clear quote tray and display submission success page with tracking link upon successful dispatch | FRONTEND |
| AYU-B2B-003-06 | Write Playwright tests verifying multi-item quote tray compilation and RFQ submission | TESTING |

**Acceptance Criteria:**
* B2B buyers can compile bespoke multi-item RFQ tenders with custom volume requests
* Tenders persist with unique tracking reference codes

**Deliverables:**
* RFQ builder in apps/web/src/features/b2b/components/QuoteTray.tsx

---
### AYU-B2B-004 – RFQ Broadcast & Targeted Supplier Routing Service

**Description:** Implement backend routing broadcasting RFQ tenders to verified manufacturers in matching categories or specific targeted facilities.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-003
* AYU-BE-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-004-01 | Implement RFQRoutingService matching tender category tags to verified Level 3 manufacturers | BACKEND |
| AYU-B2B-004-02 | Support targeted tender dispatch (direct RFQ to specific manufacturer selected by buyer) | BACKEND |
| AYU-B2B-004-03 | Dispatch instant notifications (Email, portal alert, WhatsApp) to matching manufacturer production leads | BACKEND |
| AYU-B2B-004-04 | Implement RFQ expiration timer (default 14 days) automatically closing bidding when deadline expires | BACKEND |
| AYU-B2B-004-05 | Write tests validating supplier routing accuracy and tender visibility restrictions | TESTING |

**Acceptance Criteria:**
* RFQs routed accurately to qualified licensed manufacturers
* Target delivery deadlines and expiration dates enforced

**Deliverables:**
* Routing service in apps/api/src/modules/b2b/rfq-routing.service.ts

---
### AYU-B2B-005 – Manufacturer Bidding & Quotation Submission Desk UI

**Description:** Build the bidding workspace in seller console for manufacturers to review tenders, input unit rates, lead times, and terms.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-004
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-005-01 | Implement RFQInboxTable showing open tenders matching manufacturer license categories | FRONTEND |
| AYU-B2B-005-02 | Build RFQBidModal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity | FRONTEND |
| AYU-B2B-005-03 | Support payment terms selection (e.g. 30% Advance, 70% against BL/Dispatch; 100% LC) | FRONTEND |
| AYU-B2B-005-04 | Implement POST /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to SUBMITTED | BACKEND |
| AYU-B2B-005-05 | Alert buyer via portal notification and email when new supplier quotation arrives | BACKEND |
| AYU-B2B-005-06 | Write Playwright tests verifying bidding flow and quote submission | TESTING |

**Acceptance Criteria:**
* Manufacturers have dedicated bidding workspace to review volume requests and submit formal quotations
* Buyers alerted immediately when quotes arrive

**Deliverables:**
* Bidding desk in apps/admin/src/features/b2b/ManufacturerBidding.tsx

---
### AYU-B2B-006 – Side-by-Side Supplier Quotation Comparison Matrix

**Description:** Build the comparative evaluation interface in apps/web allowing buyers to compare bids across price, lead time, GMP, and terms.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-006-01 | Implement QuoteComparisonPage displaying side-by-side comparison table of all received bids | FRONTEND |
| AYU-B2B-006-02 | Compare metrics: Offered Unit Rate (highlight lowest), Total Batch Cost, Lead Time Days (highlight fastest) | FRONTEND |
| AYU-B2B-006-03 | Compare facility credibility: Verification Level, Schedule T GMP status, NABL COA guarantee | FRONTEND |
| AYU-B2B-006-04 | Implement one-click "Accept This Quotation & Issue Purchase Order" CTA button | FRONTEND |
| AYU-B2B-006-05 | Automatically reject other competing bids with polite status notification upon winner selection | BACKEND |
| AYU-B2B-006-06 | Write Playwright test verifying bid comparison rendering and quote acceptance | TESTING |

**Acceptance Criteria:**
* Buyers can compare multiple supplier bids side-by-side across all critical procurement parameters
* Accepting a quotation initiates formal Purchase Order issuance

**Deliverables:**
* Quote comparison in apps/web/src/features/b2b/pages/QuoteComparisonPage.tsx

---
### AYU-B2B-007 – Purchase Order (PO) Generation & Digital Acceptance

**Description:** Implement formal PO generation with statutory GST calculations, legal delivery terms, and digital acceptance signatures.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-007-01 | Implement PurchaseOrderService generating binding PO document with unique identifier (AS-PO-YYYY-XXXX) | BACKEND |
| AYU-B2B-007-02 | Include itemized SKU quantities, accepted rates, HSN codes, GST 12%/18% tax breakdown, and delivery schedule | BACKEND |
| AYU-B2B-007-03 | Implement digital acceptance workflow capturing signatory name, IP address, and timestamp hash | BACKEND |
| AYU-B2B-007-04 | Generate downloadable statutory Purchase Order PDF document with QR code verification | BACKEND |
| AYU-B2B-007-05 | Write tests validating PO data integrity and digital signature recording | TESTING |

**Acceptance Criteria:**
* Legally compliant Purchase Order generated upon quote acceptance
* PDF PO downloadable with complete GST and delivery terms

**Deliverables:**
* PO service in apps/api/src/modules/b2b/po.service.ts

---
### AYU-B2B-008 – B2B Production & Dispatch Milestones Tracking

**Description:** Implement milestone state tracking for custom manufacturing runs from raw material staging to dispatch and delivery.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-008-01 | Codify production stages: PO_ACCEPTED -> ADVANCE_DEPOSITED -> PRODUCTION_STARTED -> QC_TESTED -> DISPATCH_READY -> DELIVERED | BACKEND |
| AYU-B2B-008-02 | Build milestone update controls in seller console allowing production managers to log progress | FRONTEND |
| AYU-B2B-008-03 | Mandate laboratory test COA upload before advancing to DISPATCH_READY | BACKEND |
| AYU-B2B-008-04 | Implement e-Way bill and packing list attachment uploader | FRONTEND |
| AYU-B2B-008-05 | Build buyer production timeline dashboard showing live manufacturing status and dispatch dates | FRONTEND |

**Acceptance Criteria:**
* Milestone tracking provides complete visibility into custom production batches
* Quality lab COA and e-Way bill mandatory prior to dispatch

**Deliverables:**
* Milestones in apps/web/src/features/b2b/ProductionTracker.tsx

---
### AYU-B2B-009 – B2B Wholesale & RFQ E2E Integration Testing Suite

**Description:** Write comprehensive automated test suites verifying wholesale gating, 5× MOQ discounts, RFQ bidding, and PO issuance.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-B2B-001
* AYU-B2B-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-B2B-009-01 | Write test verifying that retail users cannot access wholesale catalogue discounts | TESTING |
| AYU-B2B-009-02 | Write test asserting 5× MOQ bulk pricing applies exact 8% discount to base wholesale rate | TESTING |
| AYU-B2B-009-03 | Write test walking RFQ through creation, supplier quote submission, comparison, and PO generation | TESTING |
| AYU-B2B-009-04 | Write test verifying that production milestones require lab COA before dispatch | TESTING |
| AYU-B2B-009-05 | Achieve >85% code coverage across B2B and RFQ domain modules | TESTING |

**Acceptance Criteria:**
* Complete B2B lifecycle validated by automated integration tests
* Pricing formulas and access gating verified against regressions

**Deliverables:**
* B2B tests in apps/api/test/b2b.e2e-spec.ts
