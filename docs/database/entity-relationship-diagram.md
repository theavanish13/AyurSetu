# AyurSetu Database Architecture – Conceptual & Logical Entity-Relationship Diagram (ERD)

**Document ID:** `AYU-DB-ERD-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-DB-002`  
**Standard:** Logical Data Modeling / Crow's Foot Notation / Mermaid ERD Specification  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Domain Map

This document establishes the conceptual and logical Entity-Relationship Diagram (ERD) for the AyurSetu unified PostgreSQL database. It maps all 32 relational tables across the six core business domains, specifying explicit cardinalities (1:1, 1:N, N:M), foreign key cascades, and domain cross-references.

```mermaid
graph TD
    subgraph D1["Domain 1: Identity & Multi-Tenancy"]
        Users["USERS"]
        Orgs["ORGANIZATIONS"]
        Sessions["USER_SESSIONS & TOKENS"]
        RBAC["ROLES & PERMISSIONS"]
    end

    subgraph D2["Domain 2: Regulatory Consultancy"]
        Services["REGULATORY_SERVICES"]
        Cases["REGULATORY_CASES (10-Stage)"]
        Activities["CASE_ACTIVITIES"]
        Quotations["CASE_QUOTATIONS"]
    end

    subgraph D3["Domain 3: Document Vault & Verification"]
        Docs["DOCUMENTS (S3 Encrypted)"]
        DocVersions["DOCUMENT_VERSIONS"]
        Verifications["VERIFICATION_SUBMISSIONS (4-Level)"]
    end

    subgraph D4["Domain 4: Product Catalogue & Formulations"]
        Categories["CATEGORIES (8 Core)"]
        Products["PRODUCTS (Rule 161 / E1)"]
        Variants["PRODUCT_VARIANTS (SKUs)"]
        COAs["BATCH_COAS (NABL Lab)"]
    end

    subgraph D5["Domain 5: B2B Wholesale & RFQ"]
        Wholesale["WHOLESALE_PRICE_TIERS (8% Bulk)"]
        RFQs["RFQS (st.quote) & RFQ_ITEMS"]
        Quotes["SUPPLIER_QUOTES"]
        POs["PURCHASE_ORDERS & MILESTONES"]
    end

    subgraph D6["Domain 6: Commerce, Escrow & Orders"]
        Carts["CARTS (15m Lock) & CART_ITEMS"]
        Orders["ORDERS (5-Stage) & ITEMS"]
        Payments["PAYMENTS (Razorpay) & ESCROW"]
        Audit["FORENSIC_AUDIT_LOGS"]
    end

    Users --> Orgs
    Orgs --> Cases
    Cases --> Docs
    Orgs --> Products
    Products --> Variants
    Variants --> Wholesale
    Variants --> RFQs
    Variants --> Carts
    Carts --> Orders
    Orders --> Payments
    Payments --> Orgs
    Users --> Audit
```

---

## 2. Sub-Domain ERDs & Cardinality

### 2.1 Domain 1: Identity, Authentication & Tenancy ERD

Models users, active sessions, rotating refresh tokens with family tracking, SMS OTPs, organizations, and multi-tenant organization memberships:

```mermaid
erDiagram
    USER ||--o{ USER_SESSION : "initiates"
    USER ||--o{ ORGANIZATION_MEMBER : "belongs_to"
    ORGANIZATION ||--o{ ORGANIZATION_MEMBER : "employs"
    USER_SESSION ||--o{ REFRESH_TOKEN : "rotates"
    USER ||--o{ OTP_VERIFICATION : "challenges"
    ROLE ||--o{ ROLE_PERMISSION : "grants"
    PERMISSION ||--o{ ROLE_PERMISSION : "assigned_to"

    USER {
        uuid id PK
        string email UK
        string phone
        string password_hash
        string first_name
        string last_name
        string platform_role
        string status
        boolean email_verified
        boolean phone_verified
        timestamptz created_at
    }

    ORGANIZATION {
        uuid id PK
        string legal_name
        string trade_name
        string constitution
        string pan_number UK
        string gstin
        string ayush_license_no
        date license_valid_until
        smallint verification_level
        boolean is_verified
        string status
        timestamptz created_at
    }

    ORGANIZATION_MEMBER {
        uuid id PK
        uuid user_id FK
        uuid organization_id FK
        string role
        string status
        timestamptz created_at
    }

    USER_SESSION {
        uuid id PK
        uuid user_id FK
        string ip_address
        text user_agent
        boolean is_active
        timestamptz last_active_at
    }

    REFRESH_TOKEN {
        uuid id PK
        uuid session_id FK
        uuid family_id
        string token_hash
        boolean is_used
        boolean is_revoked
        timestamptz expires_at
    }

    OTP_VERIFICATION {
        uuid id PK
        string identifier
        string otp_hash
        string purpose
        smallint attempts_remaining
        timestamptz expires_at
        boolean is_consumed
    }

    ROLE {
        string id PK
        string name
        text description
        boolean is_system
    }

    PERMISSION {
        string id PK
        string module
        string action
        text description
    }

    ROLE_PERMISSION {
        string role_id PK,FK
        string permission_id PK,FK
    }
```

* **Cascade Rules:**
  * Deleting a `USER` cascades to `USER_SESSION` and `ORGANIZATION_MEMBER`.
  * Deleting an `ORGANIZATION` cascades to all `ORGANIZATION_MEMBER` records.

---

### 2.2 Domain 2 & 3: Regulatory State Machine & Document Vault ERD

Models the 6 core regulatory services, client applications, 10-stage regulatory cases, case quotations with milestones, document vault files, and split-screen 4-level verification reviews:

```mermaid
erDiagram
    ORGANIZATION ||--o{ REGULATORY_APPLICATION : "submits"
    REGULATORY_SERVICE ||--o{ REGULATORY_APPLICATION : "requested_for"
    REGULATORY_APPLICATION ||--o| REGULATORY_CASE : "transitions_to"
    REGULATORY_CASE ||--o{ CASE_ACTIVITY : "records"
    REGULATORY_CASE ||--o{ CASE_QUOTATION : "bills"
    CASE_QUOTATION ||--o{ QUOTATION_MILESTONE : "schedules"
    USER ||--o{ REGULATORY_CASE : "consults_on"

    ORGANIZATION ||--o{ DOCUMENT : "owns"
    DOCUMENT ||--o{ DOCUMENT_VERSION : "archives"
    DOCUMENT ||--o{ DOCUMENT_AUDIT : "tracks_access"
    ORGANIZATION ||--o{ VERIFICATION_SUBMISSION : "files"
    DOCUMENT ||--o{ VERIFICATION_SUBMISSION : "attaches_to"

    REGULATORY_SERVICE {
        string id PK
        string title
        string statutory_rule
        numeric base_consulting_fee
        numeric estimated_govt_fee
        integer standard_turnaround_days
        boolean is_active
    }

    REGULATORY_APPLICATION {
        uuid id PK
        string application_number UK
        uuid applicant_id FK
        uuid organization_id FK
        string service_id FK
        jsonb intake_payload
        string status
        timestamptz created_at
    }

    REGULATORY_CASE {
        uuid id PK
        string case_number UK
        uuid application_id FK
        uuid organization_id FK
        string service_id FK
        uuid assigned_consultant_id FK
        string current_stage
        timestamptz sla_deadline
        string statutory_application_no
        timestamptz created_at
        timestamptz updated_at
    }

    CASE_ACTIVITY {
        uuid id PK
        uuid case_id FK
        uuid actor_id FK
        string from_stage
        string to_stage
        text message
        jsonb metadata
        timestamptz created_at
    }

    CASE_QUOTATION {
        uuid id PK
        uuid case_id FK
        string quotation_number UK
        numeric consulting_fee
        numeric government_fee
        numeric gst_amount
        numeric total_amount
        string status
        timestamptz accepted_at
    }

    QUOTATION_MILESTONE {
        uuid id PK
        uuid quotation_id FK
        string milestone_name
        numeric amount
        string status
        timestamptz due_date
    }

    DOCUMENT {
        uuid id PK
        uuid organization_id FK
        uuid uploaded_by_id FK
        string document_type
        string file_name
        text s3_key
        string mime_type
        integer file_size_bytes
        string sha256_checksum
        string verification_status
        uuid verified_by_id FK
        timestamptz verified_at
        text rejection_reason
        date expiry_date
        timestamptz created_at
    }

    DOCUMENT_VERSION {
        uuid id PK
        uuid document_id FK
        integer version_number
        text s3_key
        string sha256_checksum
        timestamptz archived_at
    }

    DOCUMENT_AUDIT {
        uuid id PK
        uuid document_id FK
        uuid actor_id FK
        string action
        string ip_address
        timestamptz created_at
    }

    VERIFICATION_SUBMISSION {
        uuid id PK
        uuid organization_id FK
        uuid submitted_by_id FK
        smallint target_level
        uuid form_25d_doc_id FK
        uuid gmp_doc_id FK
        uuid nabl_coa_doc_id FK
        string status
        uuid reviewed_by_id FK
        text decision_notes
        timestamptz reviewed_at
    }
```

* **Cascade Rules:**
  * Deleting a `REGULATORY_CASE` cascades to `CASE_ACTIVITY` and `CASE_QUOTATION`.
  * Deleting a `DOCUMENT` cascades to `DOCUMENT_VERSION` and `DOCUMENT_AUDIT`.
  * Deleting an `ORGANIZATION` restricts (`ON DELETE RESTRICT`) if an open regulatory case exists, preventing accidental destruction of legal proceedings.

---

### 2.3 Domain 4: Product Catalogue & Classical Formulations ERD

Models 8 categories, brands, classical formulations, Latin actives, Schedule E1 flags, product packaging variants, batch COAs, and customer reviews:

```mermaid
erDiagram
    CATEGORY ||--o{ CATEGORY : "parent_of"
    CATEGORY ||--o{ PRODUCT : "classifies"
    ORGANIZATION ||--o{ BRAND : "owns"
    ORGANIZATION ||--o{ PRODUCT : "manufactures"
    BRAND ||--o{ PRODUCT : "brands"
    PRODUCT ||--o{ PRODUCT_VARIANT : "packaged_as"
    PRODUCT_VARIANT ||--o{ BATCH_COA : "certified_by"
    DOCUMENT ||--o| BATCH_COA : "attaches_pdf"
    PRODUCT ||--o{ REVIEW : "reviewed_by"
    USER ||--o{ REVIEW : "writes"
    PRODUCT ||--o{ PRODUCT_MODERATION_LOG : "audited_by"

    CATEGORY {
        string id PK
        string title
        string parent_id FK
        smallint display_order
        text icon_url
        boolean is_active
    }

    BRAND {
        uuid id PK
        uuid organization_id FK
        string name
        string slug UK
        text logo_url
        boolean is_verified
    }

    PRODUCT {
        uuid id PK
        uuid organization_id FK
        uuid brand_id FK
        string category_id FK
        string slug UK
        string title
        string ayurvedic_name
        string classical_reference
        text_array latin_binomials
        string formulation_type
        boolean contains_schedule_e1
        text schedule_e1_notes
        smallint verification_level
        string status
        timestamptz created_at
    }

    PRODUCT_VARIANT {
        uuid id PK
        uuid product_id FK
        string sku UK
        string packaging_size
        numeric retail_mrp
        numeric selling_price
        integer base_moq
        numeric bulk_5x_discount_pct
        integer stock_quantity
    }

    BATCH_COA {
        uuid id PK
        uuid variant_id FK
        string batch_number
        date manufacturing_date
        date expiry_date
        string nabl_lab_name
        string nabl_report_no
        boolean heavy_metals_pass
        boolean microbiological_pass
        uuid document_id FK
        timestamptz created_at
    }

    PRODUCT_MODERATION_LOG {
        uuid id PK
        uuid product_id FK
        uuid auditor_id FK
        string action
        text comments
        timestamptz created_at
    }

    REVIEW {
        uuid id PK
        uuid product_id FK
        uuid user_id FK
        smallint rating
        text comment
        boolean is_verified_buyer
        timestamptz created_at
    }
```

* **Cascade Rules:**
  * Deleting a `PRODUCT` cascades to `PRODUCT_VARIANT`, `REVIEW`, and `PRODUCT_MODERATION_LOG`.
  * Deleting a `PRODUCT_VARIANT` cascades to `BATCH_COA`.

---

### 2.4 Domain 5: B2B Wholesale Pricing & Multi-Item RFQ ERD

Models volume tiered pricing, multi-item quote building (`st.quote`), supplier quotes, purchase orders, and 5 manufacturing milestones:

```mermaid
erDiagram
    PRODUCT_VARIANT ||--o{ WHOLESALE_PRICE_TIER : "tiers"
    ORGANIZATION ||--o{ RFQ : "requests_tender"
    RFQ ||--o{ RFQ_ITEM : "contains"
    PRODUCT_VARIANT ||--o{ RFQ_ITEM : "quoted_for"
    RFQ ||--o{ SUPPLIER_QUOTE : "bids_on"
    ORGANIZATION ||--o{ SUPPLIER_QUOTE : "manufactures_quote"
    RFQ ||--o| PURCHASE_ORDER : "finalizes"
    SUPPLIER_QUOTE ||--o| PURCHASE_ORDER : "accepts_rate"
    PURCHASE_ORDER ||--o{ PRODUCTION_MILESTONE : "tracks_manufacturing"
    DOCUMENT ||--o| PRODUCTION_MILESTONE : "verifies_qc"

    WHOLESALE_PRICE_TIER {
        uuid id PK
        uuid variant_id FK
        integer min_quantity
        numeric unit_price
        numeric discount_percentage
    }

    RFQ {
        uuid id PK
        string reference_no UK
        uuid buyer_organization_id FK
        string status
        date target_delivery_date
        string payment_terms
        string delivery_state
        timestamptz created_at
    }

    RFQ_ITEM {
        uuid id PK
        uuid rfq_id FK
        uuid variant_id FK
        integer target_quantity
        numeric target_unit_price
        text packaging_spec
    }

    SUPPLIER_QUOTE {
        uuid id PK
        uuid rfq_id FK
        uuid supplier_organization_id FK
        numeric quoted_unit_price
        integer lead_time_days
        date quote_validity_date
        string status
        timestamptz created_at
    }

    PURCHASE_ORDER {
        uuid id PK
        string po_number UK
        uuid rfq_id FK
        uuid quote_id FK
        uuid buyer_org_id FK
        uuid supplier_org_id FK
        numeric total_amount
        numeric gst_amount
        string status
        timestamptz created_at
    }

    PRODUCTION_MILESTONE {
        uuid id PK
        uuid po_id FK
        string milestone_name
        string status
        uuid proof_document_id FK
        timestamptz completed_at
    }
```

* **Cascade Rules:**
  * Deleting an `RFQ` cascades to all `RFQ_ITEM` line items and `SUPPLIER_QUOTE` bids.
  * Deleting a `PURCHASE_ORDER` restricts (`ON DELETE RESTRICT`) if payments or shipments have commenced.

---

### 2.5 Domain 6: Commerce, Orders, Escrow & Payments ERD

Models 15-minute stock reserved carts, 5-stage order fulfillment, Razorpay payments, escrow holds, seller payouts, and hash-chained audit trails:

```mermaid
erDiagram
    USER ||--o{ CART : "owns"
    CART ||--o{ CART_ITEM : "holds"
    PRODUCT_VARIANT ||--o{ CART_ITEM : "reserved_in"
    USER ||--o{ ORDER : "places"
    ORGANIZATION ||--o{ ORDER : "wholesales_for"
    ORDER ||--o{ ORDER_ITEM : "comprises"
    PRODUCT_VARIANT ||--o{ ORDER_ITEM : "fulfills"
    BATCH_COA ||--o{ ORDER_ITEM : "traces_batch"
    ORDER ||--o{ PAYMENT : "captures"
    ORDER ||--o| ESCROW_HOLD : "escrows"
    ORGANIZATION ||--o{ ESCROW_HOLD : "beneficiary"
    ORGANIZATION ||--o{ PAYOUT_SETTLEMENT : "receives_disbursement"
    USER ||--o{ AUDIT_LOG : "triggers"
    ORGANIZATION ||--o{ AUDIT_LOG : "tenant_scope"

    CART {
        uuid id PK
        uuid user_id FK
        string session_token
        timestamptz reservation_expires_at
        timestamptz created_at
    }

    CART_ITEM {
        uuid id PK
        uuid cart_id FK
        uuid variant_id FK
        integer quantity
        numeric unit_price
    }

    ORDER {
        uuid id PK
        string order_number UK
        uuid customer_id FK
        uuid organization_id FK
        string order_type
        string status
        numeric subtotal_amount
        numeric tax_amount
        numeric shipping_amount
        numeric grand_total
        jsonb shipping_address
        string awb_number
        timestamptz created_at
    }

    ORDER_ITEM {
        uuid id PK
        uuid order_id FK
        uuid variant_id FK
        integer quantity
        numeric unit_price
        numeric tax_rate_pct
        uuid batch_coa_id FK
    }

    PAYMENT {
        uuid id PK
        uuid order_id FK
        string gateway
        string razorpay_order_id
        string razorpay_payment_id
        string razorpay_signature
        bigint amount_paise
        string status
        timestamptz created_at
    }

    ESCROW_HOLD {
        uuid id PK
        uuid order_id FK
        uuid seller_org_id FK
        numeric amount_held
        numeric commission_amount
        string status
        timestamptz disbursed_at
    }

    PAYOUT_SETTLEMENT {
        uuid id PK
        uuid seller_org_id FK
        string payout_batch_id
        numeric net_amount
        numeric gst_tds_amount
        string utr_number
        string status
        timestamptz processed_at
    }

    AUDIT_LOG {
        uuid id PK
        uuid actor_id FK
        uuid organization_id FK
        string action
        string resource_type
        string resource_id
        jsonb before_state
        jsonb after_state
        string previous_hash
        string current_hash
        string ip_address
        timestamptz created_at
    }
```

* **Cascade Rules:**
  * Deleting a `CART` cascades to `CART_ITEM`.
  * Deleting an `ORDER` cascades to `ORDER_ITEM`, but `ORDER` records cannot be deleted once payment is captured (`status != 'CANCELLED'`).
  * `AUDIT_LOG` records are strictly append-only and have no cascade deletion paths.

---

## 3. Cross-Domain Foreign Key Map & Referential Integrity Rules

The relational schema links distinct business modules through strictly governed foreign key constraints:

```mermaid
graph LR
    subgraph Identity["Identity Domain"]
        UsersTable["users"]
        OrgsTable["organizations"]
    end

    subgraph Regulatory["Regulatory Domain"]
        CasesTable["regulatory_cases"]
        AppsTable["regulatory_applications"]
    end

    subgraph Vault["Vault Domain"]
        DocsTable["documents"]
        VerifTable["verification_submissions"]
    end

    subgraph Catalog["Catalog & Inventory Domain"]
        ProductsTable["products"]
        VariantsTable["product_variants"]
        CoasTable["batch_coas"]
        WarehousesTable["warehouses"]
        InventoryTable["inventory_items"]
    end

    subgraph RFQDomain["B2B RFQ Domain"]
        RfqsTable["rfqs"]
        QuotesTable["supplier_quotes"]
        PosTable["purchase_orders"]
    end

    subgraph Commerce["Commerce & Logistics Domain"]
        OrdersTable["orders"]
        OrderItemsTable["order_items"]
        TrackingTable["order_tracking_events"]
        PaymentsTable["payments"]
        EscrowTable["escrow_holds"]
    end

    OrgsTable -->|1:N| CasesTable
    OrgsTable -->|1:N| DocsTable
    OrgsTable -->|1:N| ProductsTable
    OrgsTable -->|1:N| WarehousesTable
    OrgsTable -->|1:N| RfqsTable
    OrgsTable -->|1:N| QuotesTable
    OrgsTable -->|1:N| EscrowTable

    DocsTable -->|1:1| CoasTable
    DocsTable -->|1:N| VerifTable

    VariantsTable -->|1:N| OrderItemsTable
    VariantsTable -->|1:N| InventoryTable
    WarehousesTable -->|1:N| InventoryTable
    CoasTable -->|1:N| OrderItemsTable

    OrdersTable -->|1:1| EscrowTable
    OrdersTable -->|1:N| PaymentsTable
    OrdersTable -->|1:N| TrackingTable
    QuotesTable -->|1:1| PosTable
```

### 3.1 Referential Integrity Policies:

| Relationship Path | Constraint Type | Cascade Action | Statutory & Business Rationales |
| :--- | :--- | :--- | :--- |
| `organization_members` $\rightarrow$ `users` | Foreign Key | `ON DELETE CASCADE` | Removing a user account revokes organizational membership. |
| `products` $\rightarrow$ `organizations` | Foreign Key | `ON DELETE RESTRICT` | Prevents deleting an organization that has live commercial products listed. |
| `regulatory_cases` $\rightarrow$ `organizations`| Foreign Key | `ON DELETE RESTRICT` | Prevents deleting an organization with open regulatory filings. |
| `product_variants` $\rightarrow$ `products` | Foreign Key | `ON DELETE CASCADE` | Removing a parent formulation removes its packaging SKUs. |
| `order_items` $\rightarrow$ `batch_coas` | Foreign Key | `ON DELETE RESTRICT` | Preserves pharmaceutical batch traceability for dispatched medicines under Rule 161. |
| `payments` $\rightarrow$ `orders` | Foreign Key | `ON DELETE RESTRICT` | Financial records and payment attempts must never be detached from orders. |
| `order_tracking_events` $\rightarrow$ `orders` | Foreign Key | `ON DELETE CASCADE` | Removing an order cleans up its shipping milestone logs. |
| `inventory_items` $\rightarrow$ `warehouses` | Foreign Key | `ON DELETE CASCADE` | Decommissioning a warehouse clears its shelf inventory allocations. |
| `inventory_items` $\rightarrow$ `product_variants`| Foreign Key | `ON DELETE CASCADE` | Removing a variant removes its warehouse inventory allocations. |
| `documents` $\rightarrow$ `organizations` | Foreign Key | `ON DELETE CASCADE` | Removing a tenant removes its document vault metadata. |

---

## 4. Summary of Architectural Compliance

This unified Entity-Relationship Diagram satisfies all requirements of Task `AYU-DB-002`:
1. **Subtask `AYU-DB-002-01`**: Modeled Identity, RBAC, sessions, tokens, and multi-tenant organization boundaries.
2. **Subtask `AYU-DB-002-02`**: Modeled the 6 core regulatory services, 10-stage case progression, and encrypted document vault.
3. **Subtask `AYU-DB-002-03`**: Modeled the 8-category catalogue, classical references, Latin botanical actives, Schedule E1 flags, and NABL batch COAs.
4. **Subtask `AYU-DB-002-04`**: Modeled B2B tiered wholesale pricing, multi-item RFQ tenders (`st.quote`), supplier bids, and purchase orders.
5. **Subtask `AYU-DB-002-05`**: Modeled 15-minute stock reserved carts, 5-stage order tracking, Razorpay payments, and T+3 seller escrow.
6. **Subtask `AYU-DB-002-06`**: Synthesized complete unified cross-domain topology in valid Mermaid syntax with unambiguous cardinality and deletion rules.

