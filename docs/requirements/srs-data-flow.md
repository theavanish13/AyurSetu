# AyurSetu SRS – Data Flow & Information Architecture

**Document ID:** `AYU-SRS-002`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Navigation tree, Data models, State transitions)

---

## 1. Data Flow Diagrams (DFDs)

### 1.1 DFD Level 1: Regulatory Application Intake & Tracking

```mermaid
flowchart TD
    Client[Client / Manufacturer] -->|1. Select Service & Fill Questionnaire| RegService[Regulatory Module]
    Client -->|2. Upload Prerequisites| DocVault[Document Vault]
    RegService -->|3. Generate Case AYU-REG-XXXX| DB[(PostgreSQL Database)]
    DocVault -->|4. Store Metadata & Link to Case| DB
    DB -->|5. Queue Case in Intake| AdminDesk[Admin / Consultant Console]
    AdminDesk -->|6. Review Case & Send Fee Quotation| RegService
    Client -->|7. Approve Quote & Pay Milestone| PaymentEngine[Commerce Module]
    PaymentEngine -->|8. Mark Case IN_PROGRESS| DB
    AdminDesk -->|9. Review Documents & Flag Deficiencies| RegService
    RegService -->|10. Real-time Status & Defect Alerts| Client
```

### 1.2 DFD Level 1: B2B Wholesale RFQ & Quotation Negotiation

```mermaid
flowchart TD
    Distributor[Verified Distributor] -->|1. Select Items & Target Batch| RFQEngine[RFQ Module]
    RFQEngine -->|2. Create RFQ AYU-RFQ-XXXX| DB[(PostgreSQL Database)]
    DB -->|3. Match Qualified Manufacturers| MfrMatching[Matching Engine]
    MfrMatching -->|4. Broadcast to Supplier Inboxes| MFR1[Manufacturer A]
    MfrMatching -->|4. Broadcast to Supplier Inboxes| MFR2[Manufacturer B]
    MFR1 -->|5. Submit Binding Quote with Price & Lead Time| RFQEngine
    MFR2 -->|5. Submit Binding Quote with Price & Lead Time| RFQEngine
    RFQEngine -->|6. Populate Side-by-Side Comparison Matrix| Distributor
    Distributor -->|7. Accept Quotation & Issue Purchase Order| POEngine[PO Module]
    POEngine -->|8. Close Competing Bids & Lock Terms| DB
```

### 1.3 DFD Level 1: B2C Product Discovery, Cart & Checkout

```mermaid
flowchart TD
    Customer[Customer] -->|1. Search / Faceted Filter| CatalogModule[Product Catalog]
    CatalogModule -->|2. Query Approved Products| DB[(PostgreSQL Database)]
    Customer -->|3. Add Variant to Cart| CartStore[Cart Engine]
    Customer -->|4. Initiate Checkout with Shipping Address| CheckoutModule[Checkout Engine]
    CheckoutModule -->|5. Check Inventory & Reserve Stock 15m| InventoryModule[Inventory]
    CheckoutModule -->|6. Calculate Subtotal + GST + Shipping| TaxEngine[Pricing Engine]
    Customer -->|7. Authorize Payment via UPI/Card| PaymentEngine[Payment Ledger]
    PaymentEngine -->|8. Update Order CONFIRMED & Commit Stock| DB
    DB -->|9. Dispatch AWB Tracking to Customer| Customer
```

---

## 2. Information Architecture & Sitemap

### 2.1 Public Web Portal (`apps/web`)
```
/ (Home)
├── /services                          # AYUSH Services Catalog
│   ├── /services/[serviceId]          # Service Detail (Mfg, Loan, Class, Label, GMP, Export)
│   ├── /services/estimate             # Dynamic Fee Estimator
│   └── /services/classify             # Interactive Classification Tool
├── /shop                              # Public Marketplace
│   ├── /shop?cat=...&form=...         # Faceted Search & Filtering
│   ├── /shop/product/[slug]           # Product Detail Page (PDP)
│   ├── /cart                          # Cart Drawer & Checkout
│   └── /compare                       # 3-Way Product Comparison
├── /seller                            # Manufacturer & Brand Onboarding Wizard
├── /distributors                      # B2B Wholesale & RFQ Portal
│   ├── /distributors/catalogue        # Wholesale Catalogue with Tiered Discounts
│   └── /distributors/quote            # Multi-Product RFQ Builder
├── /track                             # Case Tracking (AS-REG-YYYY-XXXX)
├── /order-track                       # Order Tracking (AS-ORD-XXXXXX)
├── /knowledge                         # Regulatory Guides & Checklists
│   └── /knowledge/[articleSlug]       # Explainer Article
└── /account                           # Customer Self-Service Portal
    ├── /account/orders                # Order History & Invoices
    ├── /account/wishlist              # Saved Products
    ├── /account/addresses             # Shipping Address Book
    ├── /account/profile               # Notifications & Alerts
    └── /account/support               # Helpdesk Tickets
```

### 2.2 Admin Dashboard (`apps/admin`)
```
/admin (Dashboard Overview & KPIs)
├── /admin/verifications               # Verification Review Desk (Mfr & Dist)
├── /admin/moderation                  # Product Catalog Compliance Desk
├── /admin/regulatory                  # Regulatory Case Oversight Desk
├── /admin/consultants                 # Consultant Roster & Workloads
├── /admin/orders                      # Commercial Oversight & Refunds
├── /admin/users                       # User Administration & Roles
├── /admin/organizations               # Tenant Governance
├── /admin/cms                         # Regulatory Knowledge Hub Editor
├── /admin/support                     # Customer Dispute Helpdesk
└── /admin/audit-logs                  # Security & Compliance Trail Viewer
```
