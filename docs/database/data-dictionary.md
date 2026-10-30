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

The AyurSetu relational data dictionary specifies all entities, attributes, primary/foreign key relationships, constraints, and indexing strategies governing the PostgreSQL 16+ database. The schema is organized into **six core functional domains** comprising 32 normalized tables:

1. **Identity, Authentication & Tenancy:** Users, sessions, refresh tokens, OTP verifications, organizations, organization members, roles, permissions, and role-permission mappings.
2. **Regulatory Consultancy & Legal Cases:** Standardized AYUSH services, client applications, 10-stage regulatory cases, chronological audit activities, case quotations, and milestone payment schedules.
3. **Document Vault & Statutory Verification:** Statutory documents, immutable document versions, compliance audit logs, and split-screen 4-level verification review submissions.
4. **Product Catalogue & Classical Formulations:** 8-category hierarchy, brand owners, classical formulations, Latin binomials, Schedule E1 poison alerts, SKU packaging variants, NABL batch COAs, customer reviews, and comparison trays.
5. **B2B Wholesale Procurement & RFQ:** Tiered wholesale volume pricing (8% 5× MOQ bulk discount), multi-item RFQ tenders (`st.quote`), RFQ items, supplier bids, purchase orders, and 5-stage manufacturing milestones.
6. **Commerce, Escrow & Order Fulfillment:** Shopping carts with 15-minute reservation locks, cart items, 5-stage order fulfillment, order items, Razorpay payments, escrow holds, T+3 payout settlements, and immutable forensic audit logs.

---

## 2. Domain 1: Identity, Authentication & Tenancy

### 2.1 Table: `users`
Represents all system actors across public web, mobile, and administrative consoles.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `email` | `VARCHAR(255)` | No | None | Unique, indexed, case-insensitive (`citext`) |
| `phone` | `VARCHAR(20)` | Yes | None | E.164 formatted (`+91...`), indexed |
| `password_hash` | `VARCHAR(255)` | No | None | Argon2id cryptographic hash |
| `first_name` | `VARCHAR(100)` | No | None | Given name |
| `last_name` | `VARCHAR(100)` | No | None | Family name |
| `platform_role` | `VARCHAR(50)` | No | `'CONSUMER'` | Enum: `SUPER_ADMIN`, `REGULATORY_ADMIN`, `MARKETPLACE_ADMIN`, `COMPLIANCE_OFFICER`, `SENIOR_CONSULTANT`, `VAIDYA`, `MANUFACTURER_ADMIN`, `DISTRIBUTOR_ADMIN`, `CONSUMER` |
| `status` | `VARCHAR(30)` | No | `'ACTIVE'` | Enum: `ACTIVE`, `PENDING_VERIFICATION`, `SUSPENDED`, `DEACTIVATED` |
| `email_verified` | `BOOLEAN` | No | `false` | Email verification flag |
| `phone_verified` | `BOOLEAN` | No | `false` | OTP phone verification flag |
| `avatar_url` | `TEXT` | Yes | None | Presigned public S3 URL |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception audit timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

### 2.2 Table: `user_sessions`
Active client login sessions and device telemetry.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `user_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` ON DELETE CASCADE |
| `ip_address` | `VARCHAR(45)` | No | None | Client IP address |
| `user_agent` | `TEXT` | No | None | Browser user-agent |
| `is_active` | `BOOLEAN` | No | `true` | Session activity status |
| `last_active_at`| `TIMESTAMPTZ` | No | `now()` | Last request timestamp |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Session start timestamp |

### 2.3 Table: `refresh_tokens`
Enforces refresh token rotation and family tracking for session security.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `session_id` | `UUID` | No | None | FK $\rightarrow$ `user_sessions(id)` ON DELETE CASCADE |
| `family_id` | `UUID` | No | None | UUIDv4 grouping rotated refresh tokens in one chain |
| `token_hash` | `VARCHAR(64)` | No | None | SHA-256 hash of refresh token |
| `is_used` | `BOOLEAN` | No | `false` | Set to true upon rotation |
| `is_revoked` | `BOOLEAN` | No | `false` | Revoked if token reuse or logout is triggered |
| `expires_at` | `TIMESTAMPTZ` | No | None | Expiration timestamp (7 days) |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 2.4 Table: `otp_verifications`
Short-lived OTP challenges for phone verification and 2FA.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `identifier` | `VARCHAR(255)` | No | None | Target phone (+91...) or email |
| `otp_hash` | `VARCHAR(64)` | No | None | HMAC-SHA256 hash of 6-digit OTP |
| `purpose` | `VARCHAR(50)` | No | None | Enum: `REGISTRATION`, `LOGIN_2FA`, `LICENSE_SUBMIT`, `PASSWORD_RESET` |
| `attempts_remaining`| `SMALLINT`| No | `5` | Remaining verification attempts |
| `expires_at` | `TIMESTAMPTZ` | No | None | Valid for 300 seconds (5m) |
| `is_consumed` | `BOOLEAN` | No | `false` | Set to true upon verification |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Challenge created timestamp |

### 2.5 Table: `organizations`
Multi-tenant business entities: AYUSH manufacturers, brand owners, distributors, and testing labs.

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
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

### 2.6 Table: `organization_members`
Maps users to organizations with tenant-scoped role-based access control.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `user_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` ON DELETE CASCADE |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` ON DELETE CASCADE |
| `role` | `VARCHAR(50)` | No | `'MEMBER'` | Enum: `ORG_OWNER`, `ORG_ADMIN`, `REGULATORY_OFFICER`, `QUALITY_MANAGER`, `SALES_MANAGER`, `MEMBER` |
| `status` | `VARCHAR(30)` | No | `'ACTIVE'` | Enum: `ACTIVE`, `INVITED`, `SUSPENDED` |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `UNIQUE(user_id, organization_id)` | Constraint | — | — | Compound unique membership constraint |

### 2.7 Tables: `roles`, `permissions`, and `role_permissions`
Dynamic RBAC authorization catalog.

| Table | Primary Columns | Relationships & Constraints |
| :--- | :--- | :--- |
| **`roles`** | `id` (VARCHAR(50) PK), `name`, `description`, `is_system` (BOOLEAN) | Pre-seeded with platform & tenant roles |
| **`permissions`** | `id` (VARCHAR(100) PK), `module`, `action`, `description` | Form: `MODULE:ACTION` (e.g. `PRODUCT:CREATE`, `FORM_25D:VERIFY`) |
| **`role_permissions`** | `role_id` (FK), `permission_id` (FK) | Composite PK: `(role_id, permission_id)` |

---

## 3. Domain 2: Regulatory Consultancy & Legal Cases

### 3.1 Table: `regulatory_services`
Defines the 6 core standardized AYUSH statutory consultancy services.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `VARCHAR(30)` | No | None | Primary Key (e.g. `AYU-SRV-MFG`, `AYU-SRV-LOAN`, `AYU-SRV-EXP`, `AYU-SRV-CLASS`, `AYU-SRV-LABEL`, `AYU-SRV-GMP`) |
| `title` | `VARCHAR(255)` | No | None | Service name |
| `short_description`| `TEXT` | No | None | Summary description |
| `statutory_rule` | `VARCHAR(100)` | No | None | Legal reference (e.g. `Drugs & Cosmetics Rule 158B`, `Schedule T`) |
| `base_consulting_fee`| `NUMERIC(12,2)`| No | None | Professional advisory fee (INR) |
| `estimated_govt_fee`| `NUMERIC(12,2)`| No | None | Statutory state licensing fee estimate (INR) |
| `standard_turnaround_days`| `INTEGER` | No | `15` | Citizen Charter SLA turnaround time |
| `is_active` | `BOOLEAN` | No | `true` | Service availability flag |

### 3.2 Table: `regulatory_applications`
Client intake applications submitted via the regulatory wizard.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `application_number`| `VARCHAR(50)` | No | None | Unique: `AYU-APP-2026-XXXX` |
| `applicant_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `service_id` | `VARCHAR(30)` | No | None | FK $\rightarrow$ `regulatory_services(id)` |
| `intake_payload` | `JSONB` | No | None | Form responses (dosage form, facility area, existing licenses) |
| `status` | `VARCHAR(30)` | No | `'SUBMITTED'` | Enum: `SUBMITTED`, `CONVERTED_TO_CASE`, `REJECTED`, `WITHDRAWN` |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 3.3 Table: `regulatory_cases`
The 10-stage regulatory case tracking state machine.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `case_number` | `VARCHAR(50)` | No | None | Unique human-readable code: `AYU-REG-2026-XXXX` |
| `application_id` | `UUID` | Yes | None | FK $\rightarrow$ `regulatory_applications(id)` |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `service_id` | `VARCHAR(30)` | No | None | FK $\rightarrow$ `regulatory_services(id)` |
| `assigned_consultant_id`| `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Senior Vaidya or Legal Specialist) |
| `current_stage` | `VARCHAR(50)` | No | `'APPLICATION_SUBMITTED'` | Enum: `APPLICATION_SUBMITTED`, `DOCUMENT_VERIFICATION`, `TECHNICAL_REVIEW`, `QUERY_RAISED`, `QUERY_RESPONDED`, `STATUTORY_FILING`, `INSPECTION_SCHEDULED`, `SCRUTINY_PASSED`, `LICENSE_GRANTED`, `CASE_COMPLETED` |
| `sla_deadline` | `TIMESTAMPTZ` | No | None | Turnaround SLA cutoff timestamp |
| `statutory_application_no`| `VARCHAR(100)`| Yes | None | State AYUSH portal e-Aushadhi filing reference number |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Stage update timestamp |

### 3.4 Table: `case_activities`
Immutable chronological audit timeline of case events, notes, queries, and stage transitions.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `case_id` | `UUID` | No | None | FK $\rightarrow$ `regulatory_cases(id)` ON DELETE CASCADE |
| `actor_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `from_stage` | `VARCHAR(50)` | Yes | None | Previous stage if a transition occurred |
| `to_stage` | `VARCHAR(50)` | Yes | None | New stage |
| `message` | `TEXT` | No | None | Narrative or statutory query remarks |
| `metadata` | `JSONB` | Yes | None | Attached document IDs or SLA extensions |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Event occurrence timestamp |

### 3.5 Tables: `case_quotations` & `quotation_milestones`
Formal fee quotations, government fees, and milestone payment schedules.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `case_id` | `UUID` | No | None | FK $\rightarrow$ `regulatory_cases(id)` ON DELETE CASCADE |
| `quotation_number`| `VARCHAR(50)` | No | None | Unique: `AYU-QUO-2026-XXXX` |
| `consulting_fee` | `NUMERIC(12,2)`| No | None | Advisory fee |
| `government_fee` | `NUMERIC(12,2)`| No | None | Official state fee |
| `gst_amount` | `NUMERIC(12,2)`| No | None | 18% GST on consulting fee |
| `total_amount` | `NUMERIC(12,2)`| No | None | Grand total |
| `status` | `VARCHAR(30)` | No | `'DRAFT'` | Enum: `DRAFT`, `SENT`, `ACCEPTED`, `PAID`, `REVISED` |
| `accepted_at` | `TIMESTAMPTZ` | Yes | None | Client sign-off timestamp |

---

## 4. Domain 3: Document Vault & Statutory Verification

### 4.1 Table: `documents`
Encrypted statutory records stored in S3/R2 with compliance metadata.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` ON DELETE CASCADE |
| `uploaded_by_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `document_type` | `VARCHAR(50)` | No | None | Enum: `FORM_25D_LICENSE`, `SCHEDULE_T_GMP`, `NABL_COA_REPORT`, `GST_CERTIFICATE`, `PAN_CARD`, `FORMULATION_MASTER` |
| `file_name` | `VARCHAR(255)` | No | None | Original upload filename |
| `s3_key` | `TEXT` | No | None | S3 Object Key in private statutory vault |
| `mime_type` | `VARCHAR(100)` | No | None | Restricted: `application/pdf`, `image/png`, `image/jpeg` |
| `file_size_bytes`| `INTEGER` | No | None | Byte count (Check: `<= 15728640` / 15MB) |
| `sha256_checksum` | `VARCHAR(64)` | No | None | Cryptographic integrity hash |
| `verification_status`| `VARCHAR(30)` | No | `'QUARANTINE'` | Enum: `QUARANTINE`, `CLEAN`, `VERIFIED`, `REJECTED`, `EXPIRED` |
| `verified_by_id` | `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Compliance Officer) |
| `verified_at` | `TIMESTAMPTZ` | Yes | None | Audit timestamp |
| `rejection_reason`| `TEXT` | Yes | None | Specific regulatory defect citation |
| `expiry_date` | `DATE` | Yes | None | Valid-through date extracted by OCR |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 4.2 Table: `document_versions`
Preserves immutable historical versions when certificates are renewed.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `document_id` | `UUID` | No | None | FK $\rightarrow$ `documents(id)` ON DELETE CASCADE |
| `version_number` | `INTEGER` | No | `1` | Incremental integer: 1, 2, 3... |
| `s3_key` | `TEXT` | No | None | Archived S3 key |
| `sha256_checksum` | `VARCHAR(64)` | No | None | Integrity hash of historical version |
| `archived_at` | `TIMESTAMPTZ` | No | `now()` | Timestamp archived |

### 4.3 Table: `document_audits`
Access audit log tracking every viewing, download, and verification event.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `document_id` | `UUID` | No | None | FK $\rightarrow$ `documents(id)` ON DELETE CASCADE |
| `actor_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `action` | `VARCHAR(50)` | No | None | Enum: `VIEWED_IN_DESK`, `DOWNLOADED`, `OCR_EXTRACTED`, `STATUS_CHANGED` |
| `ip_address` | `VARCHAR(45)` | No | None | Client IP address |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Audit timestamp |

### 4.4 Table: `verification_submissions`
Captures seller onboarding submissions reviewed on the Split-Screen Verification Desk.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `submitted_by_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `target_level` | `SMALLINT` | No | `3` | Level requested (e.g. Level 3 AYUSH Licensed) |
| `form_25d_doc_id` | `UUID` | Yes | None | FK $\rightarrow$ `documents(id)` |
| `gmp_doc_id` | `UUID` | Yes | None | FK $\rightarrow$ `documents(id)` |
| `nabl_coa_doc_id` | `UUID` | Yes | None | FK $\rightarrow$ `documents(id)` |
| `status` | `VARCHAR(30)` | No | `'PENDING'` | Enum: `PENDING`, `UNDER_REVIEW`, `APPROVED`, `REJECTED` |
| `reviewed_by_id` | `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Compliance Auditor) |
| `decision_notes` | `TEXT` | Yes | None | Auditor inspection remarks |
| `reviewed_at` | `TIMESTAMPTZ` | Yes | None | Decision timestamp |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

---

## 5. Domain 4: Product Catalogue & Classical Formulations

### 5.1 Table: `categories`
Hierarchical tree of the 8 core Ayurvedic product categories.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `VARCHAR(50)` | No | None | Primary Key slug (e.g. `classical-asava-arishta`, `medicated-oils`) |
| `title` | `VARCHAR(100)` | No | None | Display title |
| `parent_id` | `VARCHAR(50)` | Yes | None | FK $\rightarrow$ `categories(id)` |
| `display_order` | `SMALLINT` | No | `0` | UI sort sequence (1 to 8) |
| `icon_url` | `TEXT` | Yes | None | Visual icon |
| `is_active` | `BOOLEAN` | No | `true` | Active status |

### 5.2 Table: `brands`
Registered commercial brands associated with manufacturers.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `name` | `VARCHAR(100)` | No | None | Brand commercial name |
| `slug` | `VARCHAR(100)` | No | None | Unique brand URL slug |
| `logo_url` | `TEXT` | Yes | None | Brand logo |
| `is_verified` | `BOOLEAN` | No | `false` | Verified status |

### 5.3 Table: `products`
Ayurvedic formulations compliant with Rule 161 and Schedule E1 poison scrutiny.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `brand_id` | `UUID` | Yes | None | FK $\rightarrow$ `brands(id)` |
| `category_id` | `VARCHAR(50)` | No | None | FK $\rightarrow$ `categories(id)` |
| `slug` | `VARCHAR(255)` | No | None | Unique SEO slug: `ashwagandha-satva-500mg` |
| `title` | `VARCHAR(255)` | No | None | Commercial product title |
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

### 5.4 Table: `product_variants`
SKUs, packaging formats, and retail pricing.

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

### 5.5 Table: `batch_coas`
NABL laboratory analysis certificates for product batches.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `variant_id` | `UUID` | No | None | FK $\rightarrow$ `product_variants(id)` ON DELETE CASCADE |
| `batch_number` | `VARCHAR(100)` | No | None | Manufacturer batch number |
| `manufacturing_date`| `DATE` | No | None | Batch manufacturing date |
| `expiry_date` | `DATE` | No | None | Batch shelf life expiry |
| `nabl_lab_name` | `VARCHAR(255)` | No | None | Testing laboratory name |
| `nabl_report_no` | `VARCHAR(100)` | No | None | Unique NABL lab report reference |
| `heavy_metals_pass`| `BOOLEAN` | No | `true` | Lead, Cadmium, Arsenic, Mercury compliance |
| `microbiological_pass`| `BOOLEAN`| No | `true` | E. coli, Salmonella, fungal count compliance |
| `document_id` | `UUID` | Yes | None | FK $\rightarrow$ `documents(id)` (Uploaded COA PDF) |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 5.6 Table: `product_moderation_logs`
Compliance auditor remarks and rejection reasons for product submissions.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `product_id` | `UUID` | No | None | FK $\rightarrow$ `products(id)` ON DELETE CASCADE |
| `auditor_id` | `UUID` | No | None | FK $\rightarrow$ `users(id)` |
| `action` | `VARCHAR(50)` | No | None | Enum: `APPROVED_LEVEL_3`, `APPROVED_LEVEL_4`, `REJECTED_CLAIM`, `FLAGGED_E1` |
| `comments` | `TEXT` | No | None | Statutory citations and feedback |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Audit timestamp |

### 5.7 Tables: `reviews` & `comparison_trays`
User reviews and 3-way side-by-side comparison tray state.

| Table | Primary Columns | Relationships & Constraints |
| :--- | :--- | :--- |
| **`reviews`** | `id` (UUID PK), `product_id` (FK), `user_id` (FK), `rating` (1-5), `comment`, `is_verified_buyer` | Unique: `(product_id, user_id)` |
| **`comparison_trays`**| `id` (UUID PK), `user_id` (FK), `product_ids` (UUID[], max 3) | Preserves client 3-way compare selection |

### 5.9 Tables: `warehouses` & `inventory_items`
Multi-warehouse storage locations and batch inventory tracking with reorder alerts.

#### Table: `warehouses`
| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `organization_id` | `UUID` | No | None | FK $\rightarrow$ `organizations(id)` ON DELETE CASCADE |
| `code` | `VARCHAR(50)` | No | None | Warehouse code (e.g. `WH-KL-001`), Unique per organization |
| `name` | `VARCHAR(255)` | No | None | Facility name |
| `address_line1` | `VARCHAR(255)` | No | None | Street / Industrial area |
| `address_line2` | `VARCHAR(255)` | Yes | None | Building / Landmark |
| `city` | `VARCHAR(100)` | No | None | City |
| `state` | `VARCHAR(100)` | No | None | State |
| `postal_code` | `VARCHAR(20)` | No | None | Postal PIN code |
| `contact_name` | `VARCHAR(150)` | Yes | None | Logistics warehouse supervisor |
| `contact_phone` | `VARCHAR(20)` | Yes | None | Contact number |
| `is_active` | `BOOLEAN` | No | `true` | Operational status |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Auto-updated timestamp |

#### Table: `inventory_items`
| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `warehouse_id` | `UUID` | No | None | FK $\rightarrow$ `warehouses(id)` ON DELETE CASCADE |
| `variant_id` | `UUID` | No | None | FK $\rightarrow$ `product_variants(id)` ON DELETE CASCADE |
| `batch_number` | `VARCHAR(100)` | Yes | None | Manufacturing batch identifier |
| `quantity_on_hand`| `INTEGER` | No | `0` | Available physical stock (Check: `>= 0`) |
| `quantity_reserved`| `INTEGER` | No | `0` | Reserved for active carts/orders (Check: `>= 0`) |
| `reorder_threshold`| `INTEGER` | No | `10` | Low-stock alert threshold |
| `reorder_quantity` | `INTEGER` | No | `50` | Recommended replenishment quantity |
| `aisle_location` | `VARCHAR(50)` | Yes | None | Warehouse bin/shelf location |
| `updated_at` | `TIMESTAMPTZ` | No | `now()` | Last stock update timestamp |

---

## 6. Domain 5: B2B Wholesale Procurement & Multi-Item RFQ

### 6.1 Table: `wholesale_price_tiers`
Volume discount pricing matrix beyond the base MOQ.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `variant_id` | `UUID` | No | None | FK $\rightarrow$ `product_variants(id)` ON DELETE CASCADE |
| `min_quantity` | `INTEGER` | No | None | Tier minimum volume (e.g. 50, 100, 500) |
| `unit_price` | `NUMERIC(10,2)`| No | None | Tier discounted unit rate (INR) |
| `discount_percentage`| `NUMERIC(5,2)`| No | None | Computed discount off MRP |

### 6.2 Table: `rfqs`
Multi-item B2B procurement tenders built via `st.quote`.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `reference_no` | `VARCHAR(50)` | No | None | Unique Tender Reference: `AS-RFQ-2026-XXXX` |
| `buyer_organization_id`| `UUID` | No | None | FK $\rightarrow$ `organizations(id)` |
| `status` | `VARCHAR(30)` | No | `'DRAFT'` | Enum: `DRAFT`, `PUBLISHED`, `QUOTES_RECEIVED`, `ACCEPTED`, `CLOSED`, `CANCELLED` |
| `target_delivery_date`| `DATE` | No | None | Desired shipment delivery deadline |
| `payment_terms` | `VARCHAR(100)` | No | `'30_DAYS_ESCROW'` | Escrow terms |
| `delivery_state` | `VARCHAR(100)` | No | None | Target delivery destination state |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 6.3 Table: `rfq_items`
Individual line items compiled into a multi-item RFQ tender.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `rfq_id` | `UUID` | No | None | FK $\rightarrow$ `rfqs(id)` ON DELETE CASCADE |
| `variant_id` | `UUID` | No | None | FK $\rightarrow$ `product_variants(id)` |
| `target_quantity` | `INTEGER` | No | None | Requested wholesale volume |
| `target_unit_price`| `NUMERIC(10,2)`| Yes | None | Buyer target price |
| `packaging_spec` | `TEXT` | Yes | None | Custom blister, bottle, or bulk drum requirement |

### 6.4 Table: `supplier_quotes`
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
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Bid submission timestamp |

### 6.5 Tables: `purchase_orders` & `production_milestones`
Formal contracts resulting from accepted quotes and manufacturing milestones.

| Table | Primary Columns | Relationships & Constraints |
| :--- | :--- | :---: |
| **`purchase_orders`** | `id` (UUID PK), `po_number`, `rfq_id` (FK), `quote_id` (FK), `buyer_org_id` (FK), `supplier_org_id` (FK), `total_amount`, `gst_amount`, `status` | Enforces accepted quote commercial terms |
| **`production_milestones`**| `id` (UUID PK), `po_id` (FK), `milestone_name`, `status` (`PENDING`, `IN_PROGRESS`, `COMPLETED`), `proof_document_id` (FK), `completed_at` | 5 stages: Raw Herb Sourcing, Batching, Lab QC, Packaging, Dispatch |

---

## 7. Domain 6: Commerce, Orders, Escrow & Payments

### 7.1 Table: `carts` & `cart_items`
Shopping cart state and 15-minute inventory stock reservation locks.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `user_id` | `UUID` | Yes | None | FK $\rightarrow$ `users(id)` (Nullable for guest sessions) |
| `session_token` | `VARCHAR(100)` | Yes | None | Guest cart tracking token |
| `reservation_expires_at`| `TIMESTAMPTZ`| Yes | None | 15-minute stock hold cutoff (Redis sync) |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

#### Table: `cart_items`
* `id` (UUID PK)
* `cart_id` (UUID FK $\rightarrow$ `carts(id)` ON DELETE CASCADE)
* `variant_id` (UUID FK $\rightarrow$ `product_variants(id)`)
* `quantity` (INTEGER, Check: `> 0`)
* `unit_price` (NUMERIC(10,2))

### 7.2 Table: `orders`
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

### 7.3 Table: `order_items`
Individual line items allocated to orders with batch traceability.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `order_id` | `UUID` | No | None | FK $\rightarrow$ `orders(id)` ON DELETE CASCADE |
| `variant_id` | `UUID` | No | None | FK $\rightarrow$ `product_variants(id)` |
| `quantity` | `INTEGER` | No | None | Quantity purchased |
| `unit_price` | `NUMERIC(10,2)`| No | None | Historical unit rate charged |
| `tax_rate_pct` | `NUMERIC(5,2)` | No | None | GST slab applied (5%, 12%, 18%) |
| `batch_coa_id` | `UUID` | Yes | None | FK $\rightarrow$ `batch_coas(id)` (Batch traceability) |

### 7.4 Table: `order_tracking_events`
Chronological courier delivery milestones and live location updates.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `order_id` | `UUID` | No | None | FK $\rightarrow$ `orders(id)` ON DELETE CASCADE |
| `stage` | `VARCHAR(30)` | No | None | Enum: `ORDER_PLACED`, `PACKED`, `COURIER`, `IN_TRANSIT`, `DELIVERED`, `CANCELLED` |
| `location` | `VARCHAR(150)` | Yes | None | Hub / Transit city (e.g. `Bhiwandi Hub, Thane`) |
| `description` | `VARCHAR(500)` | Yes | None | Courier status remarks |
| `awb_number` | `VARCHAR(100)` | Yes | None | Courier AWB tracking number |
| `courier_partner`| `VARCHAR(100)` | Yes | None | Carrier name (e.g. `Delhivery`, `BlueDart`, `Shiprocket`) |
| `event_timestamp`| `TIMESTAMPTZ` | No | `now()` | Timestamp of physical event |
| `raw_payload` | `JSONB` | Yes | None | Raw webhook payload from logistics partner |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 7.5 Table: `payments`
Razorpay transaction records, payment signatures, and authorization states.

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
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Inception timestamp |

### 7.6 Tables: `escrow_holds` & `payout_settlements`
T+3 seller payouts, platform commissions, and GST input tax credit (ITC) reconciliation.

| Table | Primary Columns | Relationships & Constraints |
| :--- | :--- | :--- |
| **`escrow_holds`** | `id` (UUID PK), `order_id` (FK), `seller_org_id` (FK), `amount_held`, `commission_amount`, `status` (`HELD`, `DISBURSED`, `REFUNDED`), `disbursed_at` | Escrow held until order reaches `DELIVERED` status + 3 days return window |
| **`payout_settlements`**| `id` (UUID PK), `seller_org_id` (FK), `payout_batch_id`, `net_amount`, `gst_tds_amount`, `utr_number`, `status` (`PROCESSED`, `FAILED`), `processed_at` | Seller bank disbursement record |

### 7.7 Table: `audit_logs`
Cryptographically hash-chained immutable forensic audit trail.

| Column | PostgreSQL Type | Nullable | Default | Constraints & Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` | `UUID` | No | `gen_random_uuid()` | Primary Key |
| `actor_id` | `UUID` | Yes | None | FK $\rightarrow$ `users(id)` |
| `organization_id` | `UUID` | Yes | None | FK $\rightarrow$ `organizations(id)` |
| `action` | `VARCHAR(100)` | No | None | Action identifier (e.g. `FORM_25D:VERIFY`, `PRODUCT:DELIST`) |
| `resource_type` | `VARCHAR(50)` | No | None | E.g. `ORGANIZATION`, `PRODUCT`, `REGULATORY_CASE` |
| `resource_id` | `VARCHAR(100)` | No | None | Target resource ID |
| `before_state` | `JSONB` | Yes | None | Entity JSON before mutation |
| `after_state` | `JSONB` | Yes | None | Entity JSON after mutation |
| `previous_hash` | `VARCHAR(64)` | No | None | SHA-256 hash of preceding audit entry |
| `current_hash` | `VARCHAR(64)` | No | None | SHA-256 of canonical entry data + previous_hash |
| `ip_address` | `VARCHAR(45)` | Yes | None | Client IP |
| `created_at` | `TIMESTAMPTZ` | No | `now()` | Tamper-evident timestamp |

---

## 8. Summary of Architectural Compliance

This data dictionary satisfies all specifications of Task `AYU-DB-001`:
1. **Subtask `AYU-DB-001-01`**: Defined Identity & Organization entities (`users`, `user_sessions`, `refresh_tokens`, `otp_verifications`, `organizations`, `organization_members`, `roles`, `permissions`, `role_permissions`).
2. **Subtask `AYU-DB-001-02`**: Defined Regulatory entities (`regulatory_services`, `regulatory_applications`, `regulatory_cases`, `case_activities`, `case_quotations`, `quotation_milestones`).
3. **Subtask `AYU-DB-001-03`**: Defined Document Vault entities (`documents`, `document_versions`, `document_audits`, `verification_submissions`).
4. **Subtask `AYU-DB-001-04`**: Defined Product & Marketplace entities (`categories`, `brands`, `products`, `product_variants`, `batch_coas`, `product_moderation_logs`, `reviews`, `comparison_trays`).
5. **Subtask `AYU-DB-001-05`**: Defined B2B & Wholesale entities (`wholesale_price_tiers`, `rfqs`, `rfq_items`, `supplier_quotes`, `purchase_orders`, `production_milestones`).
6. **Subtask `AYU-DB-001-06`**: Defined Commerce & Finance entities (`carts`, `cart_items`, `orders`, `order_items`, `payments`, `escrow_holds`, `payout_settlements`, `audit_logs`).
