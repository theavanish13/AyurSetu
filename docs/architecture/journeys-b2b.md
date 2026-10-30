# AyurSetu Architecture – B2B Wholesale, RFQ & Bulk Purchasing Journeys

**Document ID:** `AYU-JRN-006`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Wholesale Catalog, MOQ Tiers, 8% 5x MOQ Discount, Multi-Item RFQ Builder, Supplier Bidding)

---

## 1. Journey Architecture Overview

The B2B Wholesale & RFQ platform serves institutional buyers, regional distributors, hospital pharmacies, and export traders sourcing bulk finished goods and standardized raw herbs from licensed Ayurvedic manufacturers.

```mermaid
flowchart TD
    Gating[1. Wholesale Gating<br/>Level 2/3 Entity & Drug License Verification] --> Catalog[2. Wholesale Catalogue<br/>MOQ Display / Volume Price Breaks]
    Catalog --> RFQBuilder[3. Multi-Item RFQ Builder<br/>st.quote Cart / Custom Quantities / Target Pricing]
    RFQBuilder --> Broadcast[4. RFQ Dispatch<br/>Direct Manufacturer or Category Broadcast]
    Broadcast --> Bidding[5. Supplier Quotation Bidding<br/>Unit Price / Lead Time / Payment Terms]
    Bidding --> Comparison[6. Side-by-Side Comparison Matrix<br/>Best Price / Delivery Timeline / Quality Rating]
    Comparison --> Acceptance[7. PO Issuance & Milestone Escrow<br/>30% Advance / 70% Dispatch BL]
    Acceptance --> Milestones[8. Production & Dispatch Milestones<br/>Raw Material -> Batching -> Lab QC -> e-Way Bill]
```

---

## 2. Wholesale Access Gating & Tiered Pricing Architecture

### 2.1 Wholesale Access Gating
* Public retail buyers see standard retail MSRP and B2C single-pack pricing.
* The wholesale catalog and bulk volume tier buttons are locked behind verified business credentials:
  * Active GSTIN with wholesale / distribution tax status.
  * Valid Wholesale Drug Licence (Form 20B/21B) or Ayurvedic Retail/Wholesale trade registration.
  * Level 2 (Business Entity) verification completed and approved.

### 2.2 Tiered Wholesale Pricing & 5× MOQ Bulk Discount Engine
The pricing engine implements the exact mathematical discounting structure established in `AyurSetu-Website (2).html` (`app.js`):

$$	ext{Unit Price}_{	ext{Base MOQ}} = 	ext{MSRP} 	imes (1 - 	ext{Wholesale Base Discount})$$

$$	ext{Unit Price}_{5	imes 	ext{MOQ Tier}} = 	ext{Unit Price}_{	ext{Base MOQ}} 	imes 0.92 quad (8% 	ext{ additional bulk volume discount})$$

| Product SKU Sample | B2C MSRP | Standard MOQ | Base Wholesale Price | 5× MOQ Bulk Tier | 5× MOQ Tier Price | Total Tier Savings |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Ashwagandha Ghan Satva 500mg** | ₹599 / bottle | 50 units | ₹349 / unit | 250 units | **₹321 / unit** | 46.4% off MSRP |
| **Maha Narayan Taila 200ml** | ₹450 / bottle | 40 units | ₹270 / unit | 200 units | **₹248 / unit** | 44.8% off MSRP |
| **Brahmi Ghrita 150g** | ₹650 / jar | 30 units | ₹390 / unit | 150 units | **₹358 / unit** | 44.9% off MSRP |
| **Triphala Churna 500g Bulk** | ₹320 / pouch | 100 units | ₹180 / unit | 500 units | **₹165 / unit** | 48.4% off MSRP |

---

## 3. Multi-Item RFQ Builder (`st.quote`) Workflow

In addition to standard catalog checkout, B2B buyers can compile multi-item bespoke tenders using the persistent quote builder:

```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Wholesale Buyer / Distributor
    participant Web as Web Client (apps/web)
    participant RFQAPI as RFQ Module (apps/api)
    participant DB as PostgreSQL Database
    actor Mfr as Licensed Manufacturer

    Buyer->>Web: Adds multiple products to Quote Tray (st.quote)
    Buyer->>Web: Specifies customized quantities (e.g. 5,000 units), packaging type, and target rate
    Buyer->>Web: Clicks "Request Bulk Quotation"
    Web->>RFQAPI: POST /api/v1/b2b/rfq { items, deliveryPincode, targetDeliveryDate, paymentTerms }
    RFQAPI->>DB: Persist RFQ (Status: OPEN, Ref: AS-RFQ-2026-0042)
    RFQAPI->>Mfr: Dispatches RFQ Notification (Email, WhatsApp & Portal Alert)
    Mfr->>Web: Opens Manufacturer RFQ Bidding Desk
    Mfr->>RFQAPI: POST /api/v1/b2b/rfq/:id/quote { unitRate, leadTimeDays, validityDays, remarks }
    RFQAPI->>DB: Persist Supplier Quote (Status: SUBMITTED)
    RFQAPI-->>Buyer: Alerts Buyer: "New quotation received from Kerala Ayurveda Works"
```

---

## 4. Supplier Quotation Comparison Matrix & Purchase Order Issuance

When multiple manufacturers respond to an open RFQ tender, the platform compiles an automated comparison matrix:

| Metric | Manufacturer A (Kerala) | Manufacturer B (Gujarat) | Manufacturer C (Himachal) |
| :--- | :--- | :--- | :--- |
| **Offered Rate** | **₹310 / unit** (Lowest) | ₹325 / unit | ₹330 / unit |
| **Batch Lead Time** | 21 Days | 14 Days | **10 Days** (Fastest) |
| **Facility Rating** | 4.9 ★ (Schedule T GMP) | 4.7 ★ (Schedule T GMP) | 4.8 ★ (WHO-GMP + ISO) |
| **Payment Terms** | 30% Advance, 70% BL | 50% Advance, 50% Delivery | 100% LC / Bank Guarantee |
| **COA Guarantee** | Complete NABL Batch COA | In-House Lab Report | Complete NABL Batch COA |

* **PO Generation:** When the buyer selects a quotation, the platform automatically generates a legally binding, digitally signable **Purchase Order (PO)** with statutory GST breakup, terms of delivery, and inspection milestones.

---

## 5. Milestone Production & Escrow Lifecycle

```mermaid
stateDiagram-v2
    [*] --> PO_Issued: Buyer Accepts Quote & Signs PO
    PO_Issued --> Advance_Escrowed: Buyer Deposits 30% Advance in Escrow
    Advance_Escrowed --> Production_Started: Manufacturer Begins Sourcing & Extraction
    Production_Started --> In_Process_QC: Batch Compounding & In-House Analysis
    In_Process_QC --> Lab_Tested: NABL Lab Approves Heavy Metals & Contaminants
    Lab_Tested --> Dispatch_Ready: e-Way Bill Generated & Packing List Uploaded
    Dispatch_Ready --> Balance_Escrowed: Buyer Deposits Remaining 70%
    Balance_Escrowed --> In_Transit: Logistics Dispatches Shipment
    In_Transit --> Delivery_Confirmed: Warehouse Confirms Quantity & Spec
    Delivery_Confirmed --> Funds_Released: Escrow Releases 100% Funds to Manufacturer
    Funds_Released --> [*]
```
