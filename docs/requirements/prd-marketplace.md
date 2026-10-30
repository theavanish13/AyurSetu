# AyurSetu PRD – B2B & B2C Marketplace Platform Domain

**Document ID:** `AYU-PRD-003`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Categories, Catalog, B2B Tiers, RFQ, Cart, PDP, Seller Plans)

---

## 1. Domain Overview

The **AyurSetu Marketplace** provides a dual-channel commercial ecosystem connecting verified AYUSH manufacturers, Ayurvedic brand owners, wholesale distributors, and retail consumers.

Every product listed on the marketplace must originate from a verified business entity and pass mandatory catalog compliance moderation before becoming discoverable.

---

## 2. Product Taxonomy & Regulatory Categories

The catalog supports 8 primary categories aligned with AYUSH market segments:

1. **Ayurvedic Medicines:** Classical shastriya preparations (Kwath, Churna, Vati, Asava-Arishta, Bhasma, Ghruta).
2. **Herbal Supplements:** Single-herb and poly-herbal dietary extracts (Ashwagandha, Moringa, Giloy, Curcumin).
3. **Ayurvedic Oils:** Medicated therapeutic and massage oils (Brahmi Oil, Mahanarayan Oil, Kshirabala Taila).
4. **Personal Care & Cosmetics:** Herbal face washes, kumkumadi creams, hair cleansers, herbal soaps.
5. **Pain Relief Products:** Herbal balms, liniments, roll-ons, and joint care formulations.
6. **Oral Care:** Ayurvedic toothpastes, herbal tooth powders (Danta Manjan), oil pulling oils.
7. **Women's Wellness:** Shatavari granules, uterine tonics, hormonal balancing herbal teas.
8. **Health & Wellness:** Herbal wellness kits, Chyawanprash, immunity boosters, organic teas.

### Regulatory Form Types:
* `Ayurvedic medicine` (Classical formulation cited in official pharmacopoeias).
* `Ayurvedic proprietary medicine` (Patent formulation licensed under Form 25D/25E).
* `Health supplement (FSSAI)` (Dietary food supplement governed by FSSAI Nutraceutical regulations).
* `Cosmetic` (Topical personal care preparation governed by Cosmetics Rules 2020).

---

## 3. Product Variant & Packaging Architecture

Every product record supports multi-variant packaging with SKU-level tracking:
* **Dosage Forms:** Capsule, Tablet, Oil, Powder, Cream, Gel, Balm, Paste, Granules, Liquid/Syrup, Kit.
* **Pack Sizes:** Quantitative measures (e.g., `60 capsules`, `100 ml`, `150 g`, `500 g`, `3 items`).
* **Attributes per Variant:**
  * Retail Price (₹ inclusive of taxes).
  * Maximum Retail Price (MRP) for discount display.
  * Wholesale Minimum Order Quantity (MOQ).
  * Wholesale Bulk Price per Unit (₹).
  * Current Stock On-Hand & Stock Reservation Buffer.

---

## 4. Dual-Track Commerce Model: B2C vs B2B

```
+-----------------------------------------------------------------------------------+
|                        AYURSETU COMMERCIAL CHANNELS                               |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [ B2C Retail Commerce ]                   [ B2B Wholesale & RFQ ]                |
|  * Retail price per unit                   * Wholesale bulk price (>= MOQ)        |
|  * Instant Cart & Checkout                 * Tiered 5x MOQ additional discounts   |
|  * Guest & Customer accounts               * Verified Distributor network only    |
|  * Free shipping threshold (₹499)          * Multi-Product RFQ Builder            |
|  * Consumer payments (UPI, Card, COD)      * Supplier quotation & revision loop   |
|  * Courier AWB tracking (Delhivery/BlueDart)* Purchase Order (PO) milestone terms |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

### 4.1 B2C Retail Experience
* **Discovery:** Faceted search with real-time filters: Category checkboxes, Price slider (Min–Max), Dosage Form multi-select, and Verified Seller toggle.
* **Product Detail Page (PDP):** Lightbox image gallery with magnification zoom, packaging size selector, PIN-code delivery estimator, tabbed accordion (Description, Ingredients, Directions & Warnings, Seller Verification details), and Verified Buyer reviews.
* **Quick View Modal:** Fast browsing without leaving catalog pages.
* **Product Comparison:** Side-by-side comparison matrix for up to 3 products highlighting lowest price, rating, dosage form, regulatory classification, and bulk pricing.
* **Cart & Checkout:** Subtotal, shipping fee (₹49 for orders < ₹499; Free for >= ₹499), promotional coupon discount (e.g. `AYUR10` = 10% off), payment method selection (UPI, Card, NetBanking, COD).
* **Order Tracking:** 5-step milestone tracking (`Order placed` -> `Packed by seller` -> `Shipped` -> `Out for delivery` -> `Delivered`) with Courier AWB link.

### 4.2 B2B Wholesale & RFQ Experience
* **Wholesale Catalog Gating:** Verified distributors access wholesale price tiers and MOQ indicators directly in catalog and product detail pages.
* **Tiered Volume Pricing:**
  * Base MOQ Tier (e.g., 50 units @ ₹168/unit).
  * 5× MOQ Tier (e.g., 250 units @ ₹155/unit, representing an 8% volume discount).
* **B2B RFQ Builder:** Distributors select multiple catalog items or request custom bulk manufacturing, specify target batch quantities, delivery city, and fulfillment timeline.
* **Supplier Bidding Loop:** RFQs broadcast to matching verified manufacturers; manufacturers respond within 2 working days with binding quotes; distributors compare bids in a comparison matrix and convert winning quotes to Purchase Orders.

---

## 5. Seller Onboarding & Tiered Subscription Plans

To ensure high seller standards while scaling inventory, AyurSetu specifies 4 levels of seller verification:

### Verification Levels:
* **Level 1 (Account Verification):** Email address and mobile phone verified via OTP.
* **Level 2 (Business Entity Verification):** Legal company name, business constitution (Pvt Ltd, LLP, Proprietorship), PAN card, and GSTIN validation.
* **Level 3 (Facility & Document Verification):** Physical manufacturing facility address, valid AYUSH manufacturing/loan licence, and GMP certificates verified by verification officers.
* **Level 4 (Product Compliance Verification):** Individual product formulation, Schedule E1 check, and label artwork reviewed and approved before public listing.

### Seller Subscription Plans:
| Plan Name | Monthly Fee | Listing Capacity | Features & Commission |
|---|---|---|---|
| **Starter** | ₹0 / month | Up to 10 products | Retail storefront, standard order management, standard marketplace commission. |
| **Growth** | ₹2,499 / month | Up to 100 products | Distributor wholesale inquiries, priority moderation queue, featured catalog placement. |
| **Enterprise** | Custom Quote | Unlimited products | Multi-facility support, dedicated account manager, API inventory sync, discounted commission. |
