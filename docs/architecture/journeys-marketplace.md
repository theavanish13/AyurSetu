# AyurSetu Architecture – B2C Marketplace & Consumer User Journeys

**Document ID:** `AYU-JRN-005`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (8 Categories, 3-Way Compare, Cart, 5-Stage Order Tracking)

---

## 1. Journey Architecture Overview

The AyurSetu B2C Marketplace provides an authentic, compliant shopping journey for Ayurvedic consumers, wellness enthusiasts, and clinic practitioners. It bridges regulatory credibility with modern e-commerce ergonomics.

```mermaid
flowchart TD
    Discovery[1. Discovery & Search<br/>8 Categories / Search / Filter] --> PDP[2. Product Detail Page<br/>Formulation / Latin Names / Badges]
    PDP --> Compare[3. 3-Way Comparison Matrix<br/>Side-by-side Specs & References]
    PDP --> Cart[4. Shopping Cart & Lock<br/>Inventory Reservation TTL 15m]
    Cart --> Checkout[5. Checkout & Serviceability<br/>Address / Pincode / Taxes]
    Checkout --> Payment[6. Payment Gateway<br/>Razorpay UPI / Cards / NetBanking]
    Payment --> Fulfillment[7. 5-Stage Fulfillment<br/>Placed -> Packed -> Courier -> Transit -> Delivered]
    Fulfillment --> PostOrder[8. Post-Order Experience<br/>Verified Reviews / COA Download]
```

---

## 2. Product Discovery & Taxonomy

The catalogue organizes authentic Ayurvedic products across **8 core categories** defined in the prototype:

1. **Classical Formulations (Shastriya):** Formulations directly cited in authoritative texts (Charaka Samhita, Sushruta Samhita, Ashtanga Hridaya, Sharangadhara Samhita, Bhavaprakasha). Examples: *Chyawanprash Awaleha, Brahmi Ghrita, Maha Narayan Taila*.
2. **Proprietary ASU Medicines (Anubhuta):** Modern patent and proprietary formulations clinically formulated and tested with licensed Ayurvedic actives.
3. **Single Herb Extracts (Ghan Satva):** Standardized extracts (Ashwagandha 5% withanolides, Curcumin 95%, Triphala, Shatavari).
4. **Herbal Teas & Infusions (Kwath / Kadha):** Granules and loose botanical blends for immunity, respiratory, and metabolic balance.
5. **Ayurvedic Personal Care:** Herbal skin elixirs, Kumkumadi oils, sulphate-free hair cleansers, and classical Ubtan pastes.
6. **Medicated Oils & Ghee (Taila & Ghrita):** Classical sneha kalpana preparations requiring specialized temperature-controlled packaging.
7. **Bulk Raw Botanicals:** Dried herbs, roots, barks, and seeds intended for registered Ayurvedic practitioners and compounding pharmacies.
8. **Wellness & Dietary Supplements:** Daily herbal nutritionals complying with both AYUSH and FSSAI nutraceutical standards.

---

## 3. Product Detail Page (PDP) & Compliance Specifications

Each product detail page presents rich regulatory disclosures alongside standard consumer attributes:

* **Classical Pharmacopeia Citation:** Links to original classical references where applicable (e.g. *Bhaishajya Ratnavali, Chapter 16*).
* **Complete Ingredient Disclosure:** Full botanical names with Latin binomials, parts used (root, leaf, bark), and extraction ratios.
* **Schedule E1 Poison Check Alert:** Mandatory prominent statutory warning if containing regulated botanical or mineral ingredients (e.g. *Shuddha Vatsanabha, Bhang, Gunja*).
* **Progressive Verification Badge:** Display of seller Level 3/4 Verified badge with direct modal link explaining inspection parameters.
* **Batch Certificate of Analysis (COA):** Direct link to download the heavy metal, microbiological, and pesticide residue laboratory test report for the active batch.
* **Directions of Use & Anupana (Adjuvant):** Precise Ayurvedic intake guidance (e.g. *With warm milk or honey before meals*).

---

## 4. Interactive 3-Way Product Comparison Matrix

Based on the prototype's `compareTray` and side-by-side comparison modal:

* **Capacity:** Allows consumers to select up to 3 products simultaneously across the same or related categories.
* **Comparison Dimensions:**
  * Price & Unit Cost (e.g. ₹ per gram / ml).
  * Active Ingredients & Standardized Extract Ratios.
  * Classical Text Authority / Proprietary Formula Status.
  * Manufacturer Name & Level 3 Verification Status.
  * Certified Testing (Heavy Metal Free, Pesticide Residue Tested).
  * Packaging Format & Shelf Life (Expiry Date).
  * Minimum Order Quantity (B2C = 1 unit; Wholesale MOQ tier).

---

## 5. Cart Operations & Inventory Reservation

```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Consumer
    participant Web as Next.js Web App
    participant CartAPI as Cart Service (apps/api)
    participant Redis as Redis Cache / Lock
    participant DB as PostgreSQL Database

    Buyer->>Web: Clicks "Add to Cart"
    Web->>CartAPI: POST /api/v1/cart/items { productId, quantity }
    CartAPI->>DB: Query product status and stock
    alt Stock Insufficient
        CartAPI-->>Web: 400 Bad Request ("Only X units remaining in stock")
        Web-->>Buyer: Shows inline stock limit warning
    else Stock Available
        CartAPI->>CartAPI: Compute subtotal, taxes (GST 5%/12%/18%), shipping
        CartAPI-->>Web: Returns updated cart payload
        Web-->>Buyer: Shows flyout cart drawer with updated totals
    end

    Buyer->>Web: Clicks "Proceed to Checkout"
    Web->>CartAPI: POST /api/v1/cart/reserve
    CartAPI->>Redis: Set distributed lock with 15-minute TTL on SKU stock
    CartAPI-->>Web: Reservation confirmed (15:00 countdown timer active)
```

---

## 6. Checkout & Payment Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Consumer
    participant Web as Web Client
    participant OrderAPI as Order Service (apps/api)
    participant Gateway as Razorpay Payment Gateway
    participant DB as PostgreSQL Database

    Buyer->>Web: Selects / Adds Delivery Address (PIN Code validated)
    Web->>OrderAPI: POST /api/v1/orders/create-intent
    OrderAPI->>DB: Validate delivery pincode serviceability & compute shipping rate
    OrderAPI->>Gateway: Create Razorpay Order (amount, currency: INR, receipt: AS-ORD-YYYY-XXXX)
    Gateway-->>OrderAPI: Returns razorpay_order_id
    OrderAPI-->>Web: Returns razorpay_order_id, key_id, amount
    Web->>Gateway: Opens Razorpay Checkout Modal (UPI, Cards, NetBanking)
    Buyer->>Gateway: Completes Payment Authorization
    Gateway-->>Web: Returns { razorpay_payment_id, razorpay_signature }
    Web->>OrderAPI: POST /api/v1/orders/verify-payment
    OrderAPI->>OrderAPI: Verify HMAC-SHA256 signature
    OrderAPI->>DB: Update Order status = PAID, create Payment record
    OrderAPI->>DB: Commit stock reduction, clear cart
    OrderAPI-->>Web: 200 OK (Order Confirmed)
    Web-->>Buyer: Displays Order Success Page with 5-stage tracking link
```

---

## 7. 5-Stage Order Fulfillment & Tracking

Order lifecycle strictly follows the 5 stages demonstrated in `AyurSetu-Website (2).html`:

| Stage | Identifier | Milestone Description | Customer Notification |
| :--- | :--- | :--- | :--- |
| **1** | `ORDER_PLACED` | Payment verified, order registered in seller fulfillment desk. | Email & SMS with tracking link. |
| **2** | `PACKED` | Product batch allocated, COA attached, invoice generated, tamper-evident sealed. | SMS: "Packed & ready for pickup". |
| **3** | `HANDED_TO_COURIER` | AWB generated, parcel handed over to logistics partner (e.g. Shiprocket/Delhivery). | Email with courier tracking number & AWB link. |
| **4** | `IN_TRANSIT` | In movement across logistics hubs and out for local delivery. | SMS: "Out for delivery today". |
| **5** | `DELIVERED` | Successfully received by customer with digital POD / OTP confirmation. | Email & SMS: "Delivered! Leave a review". |

---

## 8. Verified Reviews & Post-Purchase Moderation

* **Eligibility:** Only verified purchasers who have completed stage 5 (`DELIVERED`) can submit product reviews.
* **Compliance Moderation Filter:**
  * Submissions automatically scanned against prohibited disease claims (e.g. "cures diabetes", "cancer remedy") under the Drugs and Magic Remedies (Objectionable Advertisements) Act.
  * Violating claims are flagged for admin moderation before public display.
