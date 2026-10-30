# PHASE 12 – Public Marketplace

**Phase Number:** 12  
**Status:** BACKLOG  
**Focus Areas:** MARKETPLACE, ECOMMERCE, PUBLIC  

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

### AYU-MKT-001 – Marketplace Homepage & Hero Discovery

**Description:** Implement high-conversion public marketplace homepage with hero banner, category quick links, verified manufacturer spotlights, and featured formulations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-PROD-008
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-001-01 | Implement MarketplaceController.getFeaturedData endpoint returning banners, trending categories, top products | BACKEND |
| AYU-MKT-001-02 | Build HeroBanner, CategoryPills, and ManufacturerSpotlight components in apps/web | FRONTEND |
| AYU-MKT-001-03 | Build FeaturedProductsCarousel component in apps/web | FRONTEND |
| AYU-MKT-001-04 | Integrate homepage components with API and verify fast initial load | INTEGRATION |
| AYU-MKT-001-05 | Write component snapshot and render tests | TESTING |


**Acceptance Criteria:**
* Homepage loads in < 1 second on mobile and desktop
* Responsive layout renders cleanly

**Deliverables:**
* Featured marketplace API
* Homepage React Server Components
* Render tests

---
### AYU-MKT-002 – Category Navigation & Hierarchical Browsing

**Description:** Build category navigation with mega-menu dropdown, breadcrumb trails, and dedicated category landing pages.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-001
* AYU-PROD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-002-01 | Build MegaMenu navigation component displaying AYUSH categories in apps/web header | FRONTEND |
| AYU-MKT-002-02 | Build CategoryBreadcrumb and CategoryLandingPage template | FRONTEND |
| AYU-MKT-002-03 | Connect navigation to category API and test subcategory routing | INTEGRATION |
| AYU-MKT-002-04 | Write tests verifying slug routing and breadcrumb trail accuracy | TESTING |


**Acceptance Criteria:**
* Breadcrumb accurately reflects category tree hierarchy
* Mega-menu accessible via keyboard and touch

**Deliverables:**
* MegaMenu UI component
* Category landing page
* Breadcrumb navigation
* Tests

---
### AYU-MKT-003 – Faceted Search, Multi-Filter & Attribute Sorting

**Description:** Implement high-performance catalog search with faceted filters: category, dosage form, dosha balance, price range, brand, and verified seller badge.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-003-01 | Implement MarketplaceController.searchProducts with query, filters, facets, and sorting | BACKEND |
| AYU-MKT-003-02 | Build SearchBar with auto-suggest dropdown in apps/web | FRONTEND |
| AYU-MKT-003-03 | Build FacetedFilterSidebar with checkbox groups, price slider, and active filter tags | FRONTEND |
| AYU-MKT-003-04 | Build ProductSortDropdown (Price: Low to High, Newest, Best Selling) | FRONTEND |
| AYU-MKT-003-05 | Connect search and filters to URL search params and API | INTEGRATION |
| AYU-MKT-003-06 | Write tests for query filtering and pagination state persistence | TESTING |


**Acceptance Criteria:**
* Filters update URL search params for shareable search links
* Facets accurately count matching products

**Deliverables:**
* Faceted search API
* FacetedFilterSidebar UI
* SearchBar component
* Filter test suite

---
### AYU-MKT-004 – Product Detail Page (PDP) & Ayurvedic Dosage Guide

**Description:** Build comprehensive Product Detail Page displaying packaging options, AYUSH certification badges, ingredient glossary, dosage recommendations, and COA downloads.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-003
* AYU-PROD-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-004-01 | Implement MarketplaceController.getProductBySlug returning full product details and related items | BACKEND |
| AYU-MKT-004-02 | Build ProductImageGallery with thumbnail selector and lightbox zoom in apps/web | FRONTEND |
| AYU-MKT-004-03 | Build VariantSelector (size, packaging) updating price and stock indicator | FRONTEND |
| AYU-MKT-004-04 | Build AyurvedicSpecAccordion (Classical Reference, Dosha Impact, Ingredients, How to Use) | FRONTEND |
| AYU-MKT-004-05 | Integrate PDP components with backend API and test variant switching | INTEGRATION |
| AYU-MKT-004-06 | Write PDP integration and rendering tests | TESTING |


**Acceptance Criteria:**
* Selecting variant updates price and stock status instantly
* Verified AYUSH license badge displayed prominently

**Deliverables:**
* PDP API endpoint
* Product Detail Page (PDP) in apps/web
* Interactive gallery & selector
* Tests

---
### AYU-MKT-005 – Shopping Cart State Machine & Guest-to-User Sync

**Description:** Implement shopping cart supporting guest persistence in localStorage and automatic synchronization with user cart on login.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-004
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-005-01 | Implement CartController and CartService endpoints (getCart, addItem, updateQuantity, removeItem, syncGuestCart) | BACKEND |
| AYU-MKT-005-02 | Build useCart Zustand store managing local state and API sync in apps/web | FRONTEND |
| AYU-MKT-005-03 | Build CartDrawer slide-over and full CartPage with item rows and order summary | FRONTEND |
| AYU-MKT-005-04 | Integrate cart with login flow to merge guest items into database cart | INTEGRATION |
| AYU-MKT-005-05 | Write tests verifying cart quantity limits and guest cart merging | TESTING |


**Acceptance Criteria:**
* Cart accurately calculates subtotal, GST, and shipping
* Guest cart merges smoothly on login without dropping items

**Deliverables:**
* Cart API service
* useCart store
* CartDrawer & CartPage UI
* Cart sync tests

---
### AYU-MKT-006 – Customer Wishlist & Saved Products Management

**Description:** Implement wishlist saving for authenticated customers with instant toggle from product cards and PDP.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-004
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-006-01 | Implement WishlistController and Service endpoints (getWishlist, toggleItem, removeItem) | BACKEND |
| AYU-MKT-006-02 | Build WishlistButton heart toggle and WishlistPage in apps/web | FRONTEND |
| AYU-MKT-006-03 | Connect wishlist button to API with optimistic UI updates | INTEGRATION |
| AYU-MKT-006-04 | Write tests for wishlist toggling and unauthenticated redirect | TESTING |


**Acceptance Criteria:**
* Clicking heart toggles item in wishlist with instant optimistic feedback
* Wishlist page lists saved products

**Deliverables:**
* Wishlist API
* WishlistButton component
* WishlistPage in apps/web
* Tests

---
### AYU-MKT-007 – Verified Buyer Reviews & Rating Moderation

**Description:** Implement verified buyer product review submission, star rating aggregation, and administrative moderation.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-007-01 | Implement ReviewsController and Service endpoints (submitReview, listProductReviews, moderateReview) | BACKEND |
| AYU-MKT-007-02 | Build ReviewSubmissionModal with star picker and verified purchase badge in apps/web | FRONTEND |
| AYU-MKT-007-03 | Build ProductReviewList with rating distribution bars on PDP | FRONTEND |
| AYU-MKT-007-04 | Build ReviewModerationDesk in apps/admin for spam/profanity checks | FRONTEND |
| AYU-MKT-007-05 | Integrate review submission and moderation workflows | INTEGRATION |
| AYU-MKT-007-06 | Write tests verifying only buyers of an item can submit verified reviews | TESTING |


**Acceptance Criteria:**
* Reviews require verified purchase to display Verified Buyer badge
* Rating aggregate updates automatically

**Deliverables:**
* Review API module
* Review list & submission UI
* Admin moderation desk
* Tests

---
### AYU-MKT-008 – Customer Account Portal & Order Overview

**Description:** Build responsive customer self-service portal in apps/web for profile settings, saved shipping addresses, and order history.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-008-01 | Implement UsersController customer profile and address book endpoints | BACKEND |
| AYU-MKT-008-02 | Build AccountLayout with sidebar (Profile, Orders, Addresses, Wishlist) in apps/web | FRONTEND |
| AYU-MKT-008-03 | Build AddressBookManager with add/edit address modal | FRONTEND |
| AYU-MKT-008-04 | Connect account views to API and test address management | INTEGRATION |
| AYU-MKT-008-05 | Write customer account integration tests | TESTING |


**Acceptance Criteria:**
* Customers can save and edit multiple delivery addresses with default selection
* Order history displayed clearly

**Deliverables:**
* Account API endpoints
* Account portal pages in apps/web
* Address manager component
* Tests

---
### AYU-MKT-009 – Marketplace SEO, Schema.org & OpenGraph Optimization

**Description:** Implement dynamic metadata generation, OpenGraph social sharing tags, and Schema.org Product / Organization JSON-LD markup.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-MKT-009-01 | Implement generateMetadata in Next.js 16 PDP generating dynamic title, description, and OG image | FRONTEND |
| AYU-MKT-009-02 | Inject Schema.org Product, AggregateRating, and Offer JSON-LD on PDP | FRONTEND |
| AYU-MKT-009-03 | Configure dynamic sitemap.ts and robots.ts in apps/web | FRONTEND |
| AYU-MKT-009-04 | Test structured data output using Google Rich Results validator | TESTING |


**Acceptance Criteria:**
* Schema.org JSON-LD validates with 0 errors on Google Rich Results tool
* Social share previews display product image and price

**Deliverables:**
* Dynamic metadata functions
* JSON-LD structured data generators
* sitemap.ts
* SEO tests

---
