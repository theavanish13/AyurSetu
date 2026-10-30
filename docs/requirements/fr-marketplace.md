# AyurSetu Functional Requirements – Marketplace & Commerce Domain

**Document ID:** `AYU-FR-MKT`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Catalog, PDP, Cart, Wholesale, RFQ, Tracking)

---

## 1. Product Catalog & Attribute Taxonomy

* **FR-MKT-001 (Taxonomy Classification):** The catalog SHALL categorize products under 8 primary categories: Ayurvedic Medicines, Herbal Supplements, Ayurvedic Oils, Personal Care & Cosmetics, Pain Relief Products, Oral Care, Women's Wellness, and Health & Wellness.
* **FR-MKT-002 (Dosage Form Attribution):** Every variant SHALL specify a standardized form: Capsule, Tablet, Oil, Powder, Cream, Gel, Balm, Paste, Granules, or Kit.
* **FR-MKT-003 (Legal Classification Tag):** Products SHALL display their statutory classification: `Ayurvedic medicine`, `Ayurvedic proprietary medicine`, `Health supplement (FSSAI)`, or `Cosmetic`.
* **FR-MKT-004 (Verified Seller Badge):** Listings from organizations with Level 3 verification SHALL render a prominent `Verified Seller` badge with security shield iconography.
* **FR-MKT-005 (Listing Approval Badge):** Listings approved by the moderation desk SHALL display an `Approved for listing*` disclaimer badge.
* **FR-MKT-006 (Botanical & Classical References):** Products categorized as Ayurvedic medicines SHALL record classical Sanskrit formulation names and active botanical ingredients.

---

## 2. Product Discovery, Comparison & PDP

* **FR-MKT-007 (Faceted Multi-Filter Search):** The shop view SHALL filter products dynamically by category checkboxes, price range (Min–Max), dosage forms, and verified sellers only.
* **FR-MKT-008 (Live Search Suggestions):** The search bar SHALL return grouped suggestions across Products, Services, and Knowledge Hub guides upon typing >= 2 characters.
* **FR-MKT-009 (Sorting Criteria):** Catalog items SHALL sort by Popularity, Price (Low to High), Price (High to Low), and Customer Rating.
* **FR-MKT-010 (Quick View Modal):** The catalog SHALL provide an instant quick-view modal allowing variant selection and cart addition without navigating away.
* **FR-MKT-011 (3-Way Comparison Matrix):** The platform SHALL support side-by-side comparison of up to 3 products, highlighting price, rating, category, regulatory type, dosage form, packaging size, MOQ bulk price, and lowest price badges.
* **FR-MKT-012 (Product Detail Page Gallery):** The PDP SHALL feature a lightbox gallery with thumbnail switching and multi-scale zoom inspection.
* **FR-MKT-013 (PDP Specification Accordion):** The PDP SHALL organize specifications into 4 tabbed panes: Description, Ingredients, Directions & Warnings, and Seller & Compliance.
* **FR-MKT-014 (PIN-Code Serviceability Checker):** The PDP SHALL validate delivery feasibility and estimated transit days against an Indian postal PIN-code database.
* **FR-MKT-015 (Verified Buyer Reviews):** The platform SHALL only allow review submissions from users with completed orders for that item, verifying review text against prohibited therapeutic claims.

---

## 3. Cart, Checkout & B2C Order Lifecycle

* **FR-MKT-016 (Cart State Management):** The system SHALL maintain shopping cart state in client storage (`localStorage`) and synchronize seamlessly with the user account upon login.
* **FR-MKT-017 (Free Delivery Threshold):** The cart SHALL apply free shipping on orders >= ₹499 and bill a flat ₹49 shipping fee on orders below ₹499.
* **FR-MKT-018 (Promotional Coupon Engine):** The checkout SHALL validate promotional coupon codes (e.g., `AYUR10` applying 10% discount) against minimum spend requirements.
* **FR-MKT-019 (Inventory Stock Reservation):** Initiating checkout SHALL reserve requested item quantities for 15 minutes, preventing stockout collisions.
* **FR-MKT-020 (Multi-Step Checkout):** Checkout SHALL guide users through Address Selection, Shipping Options, Payment Selection (UPI, Card, NetBanking, COD), and Order Review.
* **FR-MKT-021 (GST Tax Invoice Generation):** Every confirmed order SHALL automatically generate an official GST invoice itemizing CGST/SGST or IGST based on shipping state codes.
* **FR-MKT-022 (5-Stage Order Tracking):** Orders SHALL display live tracking across: `Order placed` -> `Packed by seller` -> `Shipped` -> `Out for delivery` -> `Delivered`.
* **FR-MKT-023 (Courier AWB Integration):** The order tracking view SHALL link directly to third-party courier tracking portals via Air Waybill (AWB) numbers.
* **FR-MKT-024 (Returns & Cancellations):** Customers SHALL be permitted to cancel placed orders before dispatch or request returns on unopened items within 7 days of delivery.

---

## 4. B2B Wholesale Commerce & RFQ Workflows

* **FR-MKT-025 (Wholesale Catalog Gating):** Wholesale pricing tables SHALL be gated exclusively to users with verified Distributor organizations.
* **FR-MKT-026 (MOQ Enforcement):** The platform SHALL prevent adding items to wholesale orders below the seller's Minimum Order Quantity (MOQ).
* **FR-MKT-027 (Tiered Bulk Pricing):** Products SHALL display base MOQ unit pricing and 5× MOQ bulk pricing (reflecting an 8% volume discount).
* **FR-MKT-028 (Multi-Item RFQ Builder):** Distributors SHALL be able to compile multiple products into a custom quote request list (`st.quote`) with indicative valuations.
* **FR-MKT-029 (Supplier RFQ Matching & Broadcast):** The system SHALL broadcast RFQ requests to matching verified manufacturers based on category licenses within 2 hours.
* **FR-MKT-030 (Supplier Quotation Bidding):** Manufacturers SHALL submit binding quotations detailing batch unit price, lead time, packaging specifications, and quote validity.
* **FR-MKT-031 (Quotation Comparison Matrix):** Distributors SHALL view competing supplier bids in a side-by-side matrix highlighting lowest cost and fastest delivery.
* **FR-MKT-032 (Purchase Order Generation):** Accepting a supplier quotation SHALL automatically generate an official binding Purchase Order (PO) and decline competing bids.
* **FR-MKT-033 (Production Batch Milestones):** B2B orders SHALL track production stages: Raw Material Sourcing -> Batch Production -> Quality Lab Testing (COA) -> Dispatch.
* **FR-MKT-034 through FR-MKT-040:** Detail supplier quote revisions, milestone payment escrow, distributor credit agreements, bulk packaging manifests, and recurring PO reordering.
