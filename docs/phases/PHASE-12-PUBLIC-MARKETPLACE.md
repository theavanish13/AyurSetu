# PHASE 12 – Public Marketplace

**Phase Number:** 12  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the customer-facing B2C Marketplace experience. It delivers the 8-category faceted discovery interface, compliant Product Detail Pages (PDP), the interactive 3-way product comparison matrix, cart management with 15-minute Redis inventory locking, pincode serviceability checkout, 5-stage order tracking, and verified reviews with Magic Remedies statutory moderation.

---

## 2. Parallel Development Strategy

* **Cart & Inventory Lock First:** The Redis-backed 15-minute stock reservation service is finalized before checkout UI development.
* **Component Workstreams:** PDP, 3-way comparison modal, and cart drawer are developed simultaneously against common product schemas.

---

## 3. Tasks & Subtasks Breakdown

### AYU-MKT-001 – Product Discovery, Faceted Filtering & Search UI

**Description:** Build the responsive catalogue discovery page with instant search, multi-facet filtering, and sorting in apps/web.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-008
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-001-01 | Implement ProductListingPage with responsive grid (1-col mobile, 2-col tablet, 4-col desktop) | FRONTEND |
| AYU-MKT-001-02 | Implement FacetSidebar with category tree, brand multiselect, dosage form pills, and price range slider | FRONTEND |
| AYU-MKT-001-03 | Implement verified seller filter toggle ("Verified AYUSH Manufacturers Only") | FRONTEND |
| AYU-MKT-001-04 | Implement sorting dropdown (Price: Low to High, High to Low, Most Popular, Newest Classical Formulations) | FRONTEND |
| AYU-MKT-001-05 | Implement dynamic URL query synchronization (?category=taila&sort=price_asc) with Next.js router | FRONTEND |
| AYU-MKT-001-06 | Write Playwright tests verifying faceted filter selections and product grid updates | TESTING |

**Acceptance Criteria:**
* Catalogue renders with responsive grid and filters update results in sub-100ms
* URL query parameters maintain filter state across page reloads

**Deliverables:**
* Discovery UI in apps/web/src/features/marketplace/pages/CataloguePage.tsx

---
### AYU-MKT-002 – Product Detail Page (PDP) with Classical Citations & Latin Binomials

**Description:** Build the compliant PDP presenting rich Ayurvedic statutory disclosures, ingredient Latin names, dosage directions, and COA downloads.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-CAT-002
* AYU-CAT-003
* AYU-CAT-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-002-01 | Implement ProductDetailPage layout with image gallery, thumbnail selector, and zoom lens | FRONTEND |
| AYU-MKT-002-02 | Display ClassicalReferenceBanner linking to authoritative texts (Charaka, Sushruta, Sharangadhara) | FRONTEND |
| AYU-MKT-002-03 | Display FullIngredientsTable with Sanskrit names, Latin binomials, plant parts used, and extract ratios | FRONTEND |
| AYU-MKT-002-04 | Display ScheduleE1CautionCard prominent warning if formulation contains restricted ingredients | FRONTEND |
| AYU-MKT-002-05 | Implement VariantSelector updating active price, SKU, packaging size, and stock availability | FRONTEND |
| AYU-MKT-002-06 | Provide verified batch Certificate of Analysis (COA) download modal with heavy metal test metrics | FRONTEND |

**Acceptance Criteria:**
* PDP provides full statutory transparency and classical references
* Variant switching updates price and stock instantly

**Deliverables:**
* PDP in apps/web/src/features/marketplace/pages/ProductDetailPage.tsx

---
### AYU-MKT-003 – Interactive 3-Way Product Comparison Matrix

**Description:** Implement the interactive product comparison engine allowing side-by-side evaluation of up to 3 Ayurvedic products.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-002
* AYU-FE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-003-01 | Implement CompareTray flyout bar docked at bottom of screen displaying up to 3 selected products | FRONTEND |
| AYU-MKT-003-02 | Implement CompareModal side-by-side matrix comparing price, unit cost, key actives, and extract ratios | FRONTEND |
| AYU-MKT-003-03 | Compare classical reference authority (e.g. Bhaishajya Ratnavali vs Proprietary Patent) | FRONTEND |
| AYU-MKT-003-04 | Compare quality certifications (Schedule T GMP, ISO, NABL Heavy Metal Tested) | FRONTEND |
| AYU-MKT-003-05 | Compare minimum order quantities and shelf life expiration dates | FRONTEND |
| AYU-MKT-003-06 | Write Playwright tests verifying adding/removing products and modal rendering | TESTING |

**Acceptance Criteria:**
* Users can compare up to 3 products side-by-side with clear distinction of formulation and quality metrics
* Tray persists across navigation and allows quick 1-click removal

**Deliverables:**
* Comparison matrix in apps/web/src/features/marketplace/components/ProductComparison.tsx

---
### AYU-MKT-004 – Shopping Cart Service & 15-Minute Redis Inventory Reservation Lock

**Description:** Implement shopping cart operations with atomic stock reservations holding inventory for 15 minutes during checkout.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-007
* AYU-ARCH-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-004-01 | Implement CartService managing guest and authenticated user carts in Redis and PostgreSQL | BACKEND |
| AYU-MKT-004-02 | Implement POST /cart/reserve setting distributed lock (Redis Redlock) on SKU quantities with 15-minute TTL | BACKEND |
| AYU-MKT-004-03 | Automatically release stock hold if checkout is abandoned or reservation timer expires | BACKEND |
| AYU-MKT-004-04 | Build CartDrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer | FRONTEND |
| AYU-MKT-004-05 | Write tests simulating concurrent cart reservations on limited stock asserting zero overselling | TESTING |

**Acceptance Criteria:**
* Stock held in Redis for 15 minutes during checkout and released if abandoned
* Overselling prevented under concurrent add-to-cart spikes

**Deliverables:**
* Cart module in apps/api/src/modules/cart/ and apps/web/src/features/cart/

---
### AYU-MKT-005 – Wishlist & Saved Items Management

**Description:** Implement customer wishlist management allowing authenticated users to save products for later purchasing.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-005-01 | Implement WishlistService with toggle-item endpoint adding/removing products | BACKEND |
| AYU-MKT-005-02 | Add heart icon toggle button to product cards and PDP with instantaneous optimistic UI feedback | FRONTEND |
| AYU-MKT-005-03 | Build SavedItemsPage in client account area displaying saved formulations with one-click "Move to Cart" | FRONTEND |
| AYU-MKT-005-04 | Trigger price drop and back-in-stock notifications for wishlisted items via BullMQ worker | BACKEND |
| AYU-MKT-005-05 | Write tests validating wishlist persistence and move-to-cart functionality | TESTING |

**Acceptance Criteria:**
* Wishlist operations update instantaneously with optimistic UI feedback
* Saved products easily transferred to shopping cart

**Deliverables:**
* Wishlist in apps/web/src/features/wishlist/

---
### AYU-MKT-006 – Checkout Flow & Pincode Serviceability Check

**Description:** Implement checkout steps including delivery address selection, Indian pincode serviceability validation, and tax calculation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-004
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-006-01 | Implement CheckoutPage with 3 steps: Shipping Address, Delivery Method, Payment | FRONTEND |
| AYU-MKT-006-02 | Validate Indian 6-digit PIN code against logistics serviceability API (Shiprocket/Delhivery) | BACKEND |
| AYU-MKT-006-03 | Calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone | BACKEND |
| AYU-MKT-006-04 | Compute itemized order summary (Subtotal, GST 5%/12%/18%, Shipping Fee, Total Amount Payable) | FRONTEND |
| AYU-MKT-006-05 | Enforce pre-checkout validation asserting valid active inventory reservation lock | BACKEND |
| AYU-MKT-006-06 | Write Playwright tests verifying complete checkout sequence up to payment launch | TESTING |

**Acceptance Criteria:**
* PIN code validated against serviceability database before payment initiation
* Taxes and shipping fees itemized with complete statutory accuracy

**Deliverables:**
* Checkout in apps/web/src/features/checkout/

---
### AYU-MKT-007 – 5-Stage Order Tracking UI & Notifications

**Description:** Implement customer-facing order tracking displaying live progression across the 5 fulfillment stages from the prototype.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-007-01 | Implement 5-stage tracker component: Order Placed -> Packed -> Handed to Courier -> In Transit -> Delivered | FRONTEND |
| AYU-MKT-007-02 | Display courier partner name, AWB tracking number, and live tracking webview link | FRONTEND |
| AYU-MKT-007-03 | Display allocated batch numbers and downloadable tax invoice PDF | FRONTEND |
| AYU-MKT-007-04 | Dispatch milestone notification emails and SMS upon each stage transition | BACKEND |
| AYU-MKT-007-05 | Write Playwright test verifying order tracking stepper rendering across all 5 stages | TESTING |

**Acceptance Criteria:**
* Order tracking stepper matches prototype 5-stage lifecycle
* AWB links and tax invoices accessible directly from tracking screen

**Deliverables:**
* Order tracking in apps/web/src/features/orders/OrderTracker.tsx

---
### AYU-MKT-008 – Verified Customer Reviews & Magic Remedies Statutory Filter

**Description:** Implement verified buyer product reviews with star ratings and automated pre-moderation blocking illegal therapeutic claims.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-002
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-008-01 | Restrict review submission to users who completed stage 5 (DELIVERED) for that specific SKU | BACKEND |
| AYU-MKT-008-02 | Implement review submission form with 1-5 star rating, headline, comments, and image uploads | FRONTEND |
| AYU-MKT-008-03 | Automated pre-scan of review text scanning for prohibited disease cure claims under Magic Remedies Act | BACKEND |
| AYU-MKT-008-04 | Route flagged reviews to admin moderation queue before public display | BACKEND |
| AYU-MKT-008-05 | Display verified buyer badge on approved reviews on PDP | FRONTEND |

**Acceptance Criteria:**
* Only verified purchasers can leave reviews
* Reviews violating statutory advertising restrictions quarantined for moderation

**Deliverables:**
* Review system in apps/api/src/modules/reviews/ and apps/web/src/features/reviews/

---
### AYU-MKT-009 – Marketplace E2E User Journey Testing Suite

**Description:** Write end-to-end browser journeys validating discovery, 3-way comparison, cart reservation, checkout, and order tracking.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-001
* AYU-MKT-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-009-01 | Write Playwright test for complete consumer journey (Search -> Filter -> PDP -> Add to Cart -> Checkout) | TESTING |
| AYU-MKT-009-02 | Write test verifying 3-way product comparison matrix calculations and rendering | TESTING |
| AYU-MKT-009-03 | Write test verifying 15-minute stock lock expiry and inventory release | TESTING |
| AYU-MKT-009-04 | Write test verifying 5-stage order fulfillment tracking stepper transitions | TESTING |
| AYU-MKT-009-05 | Achieve >85% E2E test coverage across public marketplace features | TESTING |

**Acceptance Criteria:**
* All core consumer journeys pass automated E2E browser tests
* Zero regressions in cart locking or checkout flow

**Deliverables:**
* E2E tests in apps/web/e2e/marketplace.spec.ts
