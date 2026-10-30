# AyurSetu Database Architecture – Constraints & Referential Integrity Specification

**Document ID:** `AYU-DB-INT-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-DB-008`  
**Standard:** PostgreSQL 16+ DDL Constraints & ACID Foreign Key Cascade Policies  
**Migration Path:** `prisma/migrations/20261030000000_init_database/migration.sql`  

---

## 1. Statutory Check Constraints Specification

To enforce business and regulatory invariants directly at the database engine level (independent of application runtime bugs), the database applies PostgreSQL `CHECK` constraints:

```mermaid
graph TD
    Inbound["Insert / Update Mutation"] --> StockCheck{"Stock >= 0?"}
    StockCheck -- No --> AbortOversell["23514 check_violation: Negative Stock Forbidden"]
    StockCheck -- Yes --> PANCheck{"Valid PAN Format?<br/>^[A-Z]{5}[0-9]{4}[A-Z]{1}$"}
    
    PANCheck -- No --> AbortPAN["23514 check_violation: Malformed Indian Income Tax PAN"]
    PANCheck -- Yes --> GSTINCheck{"Valid GSTIN Format?"}
    
    GSTINCheck -- No --> AbortGSTIN["23514 check_violation: Invalid 15-Digit GSTIN"]
    GSTINCheck -- Yes --> DocSizeCheck{"Document <= 15MB?"}
    
    DocSizeCheck -- No --> AbortDoc["23514 check_violation: Exceeds 15MB Vault Limit"]
    DocSizeCheck -- Yes --> Commit["Transaction Committed to WAL"]
```

### 1.1 Constraints Reference Table:

| Constraint Name | Target Table | Expression | Business / Statutory Justification |
| :--- | :--- | :--- | :--- |
| `chk_product_variants_stock_positive` | `product_variants` | `stock_quantity >= 0` | Prevents negative physical inventory and overselling. |
| `chk_product_variants_pricing` | `product_variants` | `retail_mrp >= 0 AND selling_price >= 0 AND selling_price <= retail_mrp` | Enforces that discounted selling price cannot exceed government mandated MRP. |
| `chk_product_variants_moq` | `product_variants` | `base_moq >= 1` | Guarantees minimum purchase unit is at least 1. |
| `chk_organizations_pan_format` | `organizations` | `pan_number ~ '^[A-Z]{5}[0-9]{4}[A-Z]{1}$'` | Statutory Indian PAN structure requirement for legitimate tax filing. |
| `chk_organizations_gstin_format` | `organizations` | `gstin IS NULL OR gstin ~ '^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$'` | Indian GSTIN structure for B2B input tax credit (ITC) claims. |
| `chk_organizations_verification_level` | `organizations` | `verification_level BETWEEN 1 AND 4` | Progressive 4-level verification hierarchy. |
| `chk_products_verification_level` | `products` | `verification_level BETWEEN 1 AND 4` | 4-tier formulation trust badge. |
| `chk_documents_max_filesize` | `documents` | `file_size_bytes > 0 AND file_size_bytes <= 15728640` | Protects database and S3 against denial-of-service file floods (max 15MB). |
| `chk_reviews_star_rating` | `reviews` | `rating BETWEEN 1 AND 5` | Standard star rating range. |
| `chk_orders_amounts_positive` | `orders` | `subtotal_amount >= 0 AND tax_amount >= 0 AND grand_total >= 0` | Prevents negative total invoices. |
| `chk_payments_amount_positive` | `payments` | `amount_paise > 0` | Payment transactions must carry positive currency values. |

---

## 2. Foreign Key Deletion Cascades & Restricted Boundaries

```mermaid
graph TD
    subgraph DeletionCascades["ON DELETE CASCADE (Non-Critical Child Records)"]
        Cart["Cart Deleted"] --> CartItems["CartItems Purged"]
        Session["UserSession Terminated"] --> RefreshTokens["RefreshTokens Revoked"]
        Product["Product Deleted"] --> Variants["SKUs Deleted"]
        RFQ["RFQ Cancelled"] --> Items["RFQ Items Purged"]
    end

    subgraph DeletionRestrictions["ON DELETE RESTRICT (Protected Legal Records)"]
        OrgDel["Attempt Org Delete"] -.->|Blocked| LiveProducts["Has Active Products Listed"]
        OrgDel -.->|Blocked| OpenCases["Has Active Regulatory Case"]
        OrderDel["Attempt Order Delete"] -.->|Blocked| EscrowDisbursed["Escrow Captured"]
        COADel["Attempt COA Delete"] -.->|Blocked| DispatchedBatches["Batch Traced in OrderItem"]
    end
```

---

## 3. Automated Integrity Verification Protocol

Automated test cases verify that attempting to violate any statutory constraint triggers a PostgreSQL `23514 check_violation` exception:
```sql
-- Test 1: Verify negative stock rejection
INSERT INTO product_variants (id, product_id, sku, packaging_size, retail_mrp, selling_price, stock_quantity)
VALUES (gen_random_uuid(), '...', 'TEST-SKU-01', '100ml', 200.00, 150.00, -5);
-- Expected result: ERROR 23514: new row for relation "product_variants" violates check constraint "chk_product_variants_stock_positive"

-- Test 2: Verify malformed PAN rejection
INSERT INTO organizations (id, legal_name, trade_name, pan_number)
VALUES (gen_random_uuid(), 'Fake Org', 'Fake', '12345INVALID');
-- Expected result: ERROR 23514: violates check constraint "chk_organizations_pan_format"
```

