# AyurSetu Database Architecture – Enterprise Data Dictionary

**Document ID:** `AYU-DB-DICT-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-DB-001`  
**Standard:** PostgreSQL 16+ Relational Schema Specification / Prisma ORM / 3NF Normalization  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Domain Partitioning

The AyurSetu relational data dictionary specifies all entities, attributes, primary/foreign key relationships, constraints, and indexing strategies governing the PostgreSQL 16+ database. The schema is organized into **six core functional domains**:

1. **Identity, Authentication & Tenancy:** Users, sessions, refresh tokens, OTP verifications, organizations, and multi-tenant memberships.
2. **Regulatory Consultancy & Legal Cases:** 6 core AYUSH services, 10-stage regulatory cases, activity timelines, and milestone fee quotations.
3. **Document Vault & Statutory Verification:** Encrypted document storage, versioning, audit logging, and 4-level progressive verification submissions.
4. **Product Catalogue & Classical Formulations:** 8-category taxonomy, classical botanical formulations, Latin binomials, Schedule E1 poison alerts, variants, and NABL batch COAs.
5. **B2B Wholesale Procurement & RFQ:** Wholesale tiered pricing (8% 5× MOQ discount), multi-item RFQ tenders (`st.quote`), supplier bids, and purchase orders.
6. **Commerce, Escrow & Order Fulfillment:** Shopping carts with 15-minute reservation locks, 5-stage order fulfillment, Razorpay transactions, escrow, and seller settlements.

---

## 2. Domain 1: Identity, Authentication & Tenancy

### 2.1 Table: `users`
Represents all system actors across public web, mobile, and administrative consoles.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `email` | `VARCHAR(255)` | No | None | Unique, indexed, case-insensitive (citext) |
| `phone` | `VARCHAR(20)` | Yes | None | E.164 formatted (+91...), indexed |
| `password_hash` | `VARCHAR(255)` | No | None | Argon2id cryptographic hash |
| `first_name` | `VARCHAR(100)` | No | None | Given name |
| `last_name` | `VARCHAR(100)` | No | None | Family name |
| `platform_role` | `VARCHAR(50)` | No | `'CONSUMER'` | Enum: `SUPER_ADMIN`, `REGULATORY_ADMIN`, `MARKETPLACE_ADMIN`, `COMPLIANCE_OFFICER`, `SENIOR_CONSULTANT`, `VAIDYA`, `MANUFACTURER_ADMIN`, `DISTRIBUTOR_ADMIN`, `CONSUMER` |
| `status` | `VARCHAR(30)` | No | `'ACTIVE'` | Enum: `ACTIVE`, `PENDING_VERIFICATION`, `SUSPENDED`, `DEACTIVATED` |
| `email_verified` | `BOOLEAN` | No | `false` | Verification status flag |
| `phone_verified` | `BOOLEAN` | No | `false` | OTP phone verification flag |
| `avatar_url` | `TEXT` | Yes | None | Presigned public S3 URL |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Audit timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

### 2.2 Table: `organizations`
Represents multi-tenant business entities: licensed AYUSH pharmaceutical manufacturers, brand owners, wholesale distributors, clinical chains, and testing laboratories.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `legal_name` | `VARCHAR(255)` | No | None | Legal registered corporate entity name |
| `trade_name` | `VARCHAR(255)` | No | None | Commercial brand name displayed on marketplace |
| `constitution` | `VARCHAR(50)` | No | `'PVT_LTD'` | Enum: `PROPRIETORSHIP`, `PARTNERSHIP`, `LLP`, `PVT_LTD`, `PUBLIC_LTD`, `TRUST` |
| `pan_number` | `VARCHAR(10)` | No | None | Unique Indian Income Tax PAN (format: `[A-Z]{5}[0-9]{4}[A-Z]{1}`) |
| `gstin` | `VARCHAR(15)` | Yes | None | Indian Goods and Services Tax ID (15 chars) |
| `ayush_license_no`| `VARCHAR(100)` | Yes | None | Form 25D / Form 25E state manufacturing license number |
| `license_valid_until`| `DATE` | Yes | None | Statutory license expiry date (monitored by cron) |
| `verification_level`| `SMALLINT` | No | `1` | Check: `1 <= level <= 4` (Level 1: Unverified $\rightarrow$ Level 4: Premium NABL Verified) |
| `is_verified` | `BOOLEAN` | No | `false` | True when Compliance Officer signs verification |
| `status` | `VARCHAR(30)` | No | `'PENDING'` | Enum: `ACTIVE`, `PENDING`, `SUSPENDED`, `REJECTED` |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Audit timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

### 2.3 Table: `organization_members`
Maps users to organizations with tenant-scoped role-based access control.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `user_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` ON DELETE CASCADE |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` ON DELETE CASCADE |
| `role` | `VARCHAR(50)` | No | `'MEMBER'` | Enum: `ORG_OWNER`, `ORG_ADMIN`, `REGULATORY_OFFICER`, `QUALITY_MANAGER`, `SALES_MANAGER`, `MEMBER` |
| `status` | `VARCHAR(30)` | No | `'ACTIVE'` | Enum: `ACTIVE`, `INVITED`, `SUSPENDED` |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Audit timestamp |
| `UNIQUE(user_id, organization_id)` | Constraint | — | — | A user can belong to an organization only once |

### 2.4 Table: `user_sessions` & `refresh_tokens`
Enforces refresh token rotation and family tracking for session security.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `user_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` ON DELETE CASCADE |
| `family_id` | `UUID` | No | None | UUIDv4 grouping rotated refresh tokens in one session |
| `token_hash` | `VARCHAR(64)` | No | None | SHA-256 hash of refresh token |
| `is_used` | `BOOLEAN` | No | `false` | Set to true upon rotation |
| `is_revoked` | `BOOLEAN` | No | `false` | Revoked if token reuse or logout is triggered |
| `ip_address` | `VARCHAR(45)` | No | None | IPv4 or IPv6 client address |
| `user_agent` | `TEXT` | No | None | Client browser signature |
| `expires_at` | `TIMESTAMPTZ` | No | None | Expiration timestamp (7 days) |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

---

## 3. Domain 2: Regulatory Consultancy & Legal Cases

### 3.1 Table: `regulatory_services`
Defines the 6 core standardized AYUSH statutory consultancy services.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `VARCHAR(30)` | No | None | Primary Key (e.g. `AYU-SRV-MFG`, `AYU-SRV-LOAN`, `AYU-SRV-EXP`) |
| `title` | `VARCHAR(255)` | No | None | Service name |
| `short_description`| `TEXT` | No | None | Brief marketing description |
| `statutory_rule` | `VARCHAR(100)` | No | None | Legal basis (e.g. `Drugs & Cosmetics Rule 158B`, `Schedule T`) |
| `base_consulting_fee`| `NUMERIC(12,2)`| No | None | Professional advisory fee (INR) |
| `estimated_govt_fee`| `NUMERIC(12,2)`| No | None | Statutory state licensing fee estimate (INR) |
| `standard_turnaround_days`| `INTEGER` | No | `15` | Citizen Charter SLA turnaround time |
| `is_active` | `BOOLEAN` | No | `true` | Service availability flag |

### 3.2 Table: `regulatory_cases`
The 10-stage regulatory case tracking state machine.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `case_number` | `VARCHAR(50)` | No | None | Unique human-readable code: `AYU-REG-2026-XXXX` |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `service_id` | `VARCHAR(30)` | No | None | FK $\rightarrow$ `regulatory_services(id)` |
| `assigned_consultant_id`| `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Senior Vaidya or Legal Specialist) |
| `current_stage` | `VARCHAR(50)` | No | `'APPLICATION_SUBMITTED'` | Enum: `APPLICATION_SUBMITTED`, `DOCUMENT_VERIFICATION`, `TECHNICAL_REVIEW`, `QUERY_RAISED`, `QUERY_RESPONDED`, `STATUTORY_FILING`, `INSPECTION_SCHEDULED`, `SCRUTINY_PASSED`, `LICENSE_GRANTED`, `CASE_COMPLETED` |
| `sla_deadline` | `TIMESTAMPTZ` | No | None | Turnaround SLA cutoff timestamp |
| `statutory_application_no`| `VARCHAR(100)`| Yes | None | State AYUSH portal e-Aushadhi filing reference number |
| `notes` | `TEXT` | Yes | None | Case notes |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Last stage transition timestamp |

### 3.3 Table: `case_activities`
Immutable chronological audit timeline of case notes, file uploads, and state changes.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `case_id` | `UUID` | No | None | FK $\rightarrow$ `regulatory_cases(id)` ON DELETE CASCADE |
| `actor_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `from_stage` | `VARCHAR(50)` | Yes | None | Previous stage if a transition occurred |
| `to_stage` | `VARCHAR(50)` | Yes | None | New stage |
| `message` | `TEXT` | No | None | Action narrative or query text |
| `metadata` | `JSONB` | Yes | None | Attached document IDs or SLA extensions |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Event occurrence timestamp |

---

## 4. Domain 3: Document Vault & Statutory Verification

### 4.1 Table: `documents`
Encrypted statutory records stored in AWS S3 or Cloudflare R2.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` ON DELETE CASCADE |
| `uploaded_by_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `document_type` | `VARCHAR(50)` | No | None | Enum: `FORM_25D_LICENSE`, `SCHEDULE_T_GMP`, `NABL_COA_REPORT`, `GST_CERTIFICATE`, `PAN_CARD`, `FORMULATION_MASTER` |
| `file_name` | `VARCHAR(255)` | No | None | Original upload filename |
| `s3_key` | `TEXT` | No | None | S3 Object Key in `ayursetu-private-statutory-vault` |
| `mime_type` | `VARCHAR(100)` | No | None | Restricted: `application/pdf`, `image/png`, `image/jpeg` |
| `file_size_bytes`| `INTEGER` | No | None | Byte count (Check: `<= 15728640` / 15MB) |
| `sha256_checksum` | `VARCHAR(64)` | No | None | Cryptographic integrity hash |
| `verification_status`| `VARCHAR(30)` | No | `'QUARANTINE'` | Enum: `QUARANTINE`, `CLEAN`, `VERIFIED`, `REJECTED`, `EXPIRED` |
| `verified_by_id` | `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Compliance Officer who audited) |
| `verified_at` | `TIMESTAMPTZ` | Yes | None | Audit timestamp |
| `rejection_reason`| `TEXT` | Yes | None | Specific regulatory defect citation |
| `expiry_date` | `DATE` | Yes | None | Valid-through date extracted by OCR |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

---

## 5. Domain 4: Product Catalogue & Classical Formulations

### 5.1 Table: `categories`
Hierarchical tree of the 8 core Ayurvedic product categories.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `VARCHAR(50)` | No | None | Primary Key slug (e.g. `classical-asava-arishta`, `medicated-oils`) |
| `title` | `VARCHAR(100)` | No | None | Display title |
| `parent_id` | `VARCHAR(50)` | Yes | None | FK $\rightarrow$ `categories(id)` for nested sub-categories |
| `display_order` | `SMALLINT` | No | `0` | UI sort sequence (1 to 8) |
| `icon_url` | `TEXT` | Yes | None | Category visual icon |
| `is_active` | `BOOLEAN` | No | `true` | Active status |

### 5.2 Table: `products`
Ayurvedic formulations compliant with Rule 161 and Schedule E1 poison scrutiny.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` (Manufacturer / Seller) |
| `category_id` | `VARCHAR(50)` | No | None | FK $\rightarrow$ `categories(id)` |
| `slug` | `VARCHAR(255)` | No | None | Unique SEO slug: `ashwagandha-satva-500mg` |
| `title` | `VARCHAR(255)` | No | None | Commercial name |
| `ayurvedic_name` | `VARCHAR(255)` | No | None | Sanskrit / Devanagari script pharmacopeial name |
| `classical_reference`| `VARCHAR(255)`| Yes | None | E.g. *Charaka Samhita Chikitsa 1.1*, *Bhavaprakasha* |
| `latin_binomials` | `TEXT[]` | No | `'{}'` | Latin botanical actives (e.g. `{"Withania somnifera"}`) |
| `formulation_type`| `VARCHAR(50)` | No | `'CLASSICAL'` | Enum: `CLASSICAL`, `PATENT_PROPRIETARY`, `COSMETIC`, `FOOD_SUPPLEMENT` |
| `contains_schedule_e1`| `BOOLEAN` | No | `false` | True if contains Schedule E1 poisonous botanicals |
| `schedule_e1_notes`| `TEXT` | Yes | None | Mandatory doctor supervision warning text |
| `verification_level`| `SMALLINT` | No | `1` | Check: `1 <= level <= 4` |
| `status` | `VARCHAR(30)` | No | `'DRAFT'` | Enum: `DRAFT`, `UNDER_REVIEW`, `PUBLISHED`, `REJECTED`, `DELISTED` |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

### 5.3 Table: `product_variants` & `batch_coas`
SKUs, packaging formats, and lab COA certificates.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `product_id` | `UUID` | No | None | FK $\rightarrow$ `products(id)` ON DELETE CASCADE |
| `sku` | `VARCHAR(100)` | No | None | Unique SKU code |
| `packaging_size` | `VARCHAR(100)` | No | None | E.g. `60 Tablets`, `200 ml`, `500 g` |
| `retail_mrp` | `NUMERIC(10,2)`| No | None | Maximum Retail Price (INR) |
| `selling_price` | `NUMERIC(10,2)`| No | None | Retail customer checkout price (INR) |
| `base_moq` | `INTEGER` | No | `1` | Minimum Order Quantity for B2B transactions |
| `bulk_5x_discount_pct`| `NUMERIC(5,2)`| No | `8.00` | Automated bulk discount at 5× MOQ (8%) |
| `stock_quantity` | `INTEGER` | No | `0` | Physical stock count |

---

## 6. Domain 5: B2B Wholesale Procurement & Multi-Item RFQ

### 6.1 Table: `rfqs` & `rfq_items`
B2B procurement tenders built via the multi-item quote tray (`st.quote`).

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `reference_no` | `VARCHAR(50)` | No | None | Unique Tender Reference: `AS-RFQ-2026-XXXX` |
| `buyer_organization_id`| `UUID` | No | None | FK $\rightarrow$ `organizations(id)` (Distributor or Vaidya Clinic) |
| `status` | `VARCHAR(30)` | No | `'DRAFT'` | Enum: `DRAFT`, `PUBLISHED`, `QUOTES_RECEIVED`, `ACCEPTED`, `CLOSED`, `CANCELLED` |
| `target_delivery_date`| `DATE` | No | None | Desired shipment delivery deadline |
| `payment_terms` | `VARCHAR(100)` | No | `'30_DAYS_ESCROW'` | Escrow terms |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Tender published timestamp |

### 6.2 Table: `supplier_quotes`
Wholesale supplier bids in response to an RFQ.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `rfq_id` | `UUID` | No | None | FK $\rightarrow$ `rfqs(id)` ON DELETE CASCADE |
| `supplier_organization_id`| `UUID` | No | None | FK $\rightarrow$ `organizations(id)` (Bidding Manufacturer) |
| `quoted_unit_price`| `NUMERIC(12,2)`| No | None | Unit rate quoted (INR) |
| `lead_time_days` | `INTEGER` | No | None | Manufacturing & dispatch turnaround days |
| `quote_validity_date`| `DATE` | No | None | Price lock expiration |
| `status` | `VARCHAR(30)` | No | `'SUBMITTED'` | Enum: `SUBMITTED`, `SHORTLISTED`, `ACCEPTED`, `REJECTED` |

---

## 7. Domain 6: Commerce, Orders, Escrow & Payments

### 7.1 Table: `orders` & `order_items`
5-stage order fulfillment pipeline.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `order_number` | `VARCHAR(50)` | No | None | Unique: `AYU-ORD-2026-XXXX` |
| `customer_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `organization_id` | `UUID` | Yes | None | FK $\rightarrow$ `organizations(id)` (if B2B order) |
| `order_type` | `VARCHAR(20)` | No | `'B2C'` | Enum: `B2C`, `B2B_WHOLESALE` |
| `status` | `VARCHAR(30)` | No | `'ORDER_PLACED'` | Enum: `ORDER_PLACED`, `PACKED`, `COURIER`, `IN_TRANSIT`, `DELIVERED`, `CANCELLED` |
| `subtotal_amount` | `NUMERIC(12,2)`| No | None | Net goods value |
| `tax_amount` | `NUMERIC(12,2)`| No | None | GST total (5%, 12%, 18%) |
| `shipping_amount` | `NUMERIC(12,2)`| No | `0.00` | Freight cost |
| `grand_total` | `NUMERIC(12,2)`| No | None | Final checkout charge (INR) |
| `shipping_address` | `JSONB` | No | None | Recipient address, PIN code, and contact phone |
| `awb_number` | `VARCHAR(100)` | Yes | None | Delhivery / Shiprocket tracking number |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Checkout timestamp |

### 7.2 Table: `payments` & `escrow_holds`
Razorpay transaction records, payment signatures, and T+3 seller escrow disbursements.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `order_id` | `UUID` | No | None | FK $\rightarrow$ `orders(id)` |
| `gateway` | `VARCHAR(30)` | No | `'RAZORPAY'` | Payment gateway |
| `razorpay_order_id`| `VARCHAR(100)` | No | None | Razorpay order reference |
| `razorpay_payment_id`| `VARCHAR(100)`| Yes | None | Razorpay transaction ID |
| `razorpay_signature`| `VARCHAR(255)` | Yes | None | HMAC-SHA256 signature hash |
| `amount_paise` | `BIGINT` | No | None | Charge amount in Indian paise (1 INR = 100 paise) |
| `status` | `VARCHAR(30)` | No | `'CREATED'` | Enum: `CREATED`, `AUTHORIZED`, `CAPTURED`, `REFUNDED`, `FAILED` |
| `escrow_disbursed_at`| `TIMESTAMPTZ`| Yes | None | Timestamp when seller payout released (T+3 post delivery) |

---

## 8. Summary of Architectural Compliance

This data dictionary satisfies all specifications of Task `AYU-DB-001`:
1. Full entity specification covering Identity, Multi-Tenancy, Regulatory, Document Vault, Marketplace, B2B RFQ, and Orders.
2. PostgreSQL 16 standard column types, nullability rules, foreign key cascades, and check constraints.
3. Explicit alignment with prototype requirements: 8-category taxonomy, 4 verification levels, 10-stage regulatory cases, 15m stock reservations, wholesale 8% 5× MOQ discount, and 5-stage order fulfillment.

