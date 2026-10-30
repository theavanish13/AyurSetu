-- AyurSetu Initial Database Migration & Statutory Integrity Constraints
-- Standard: PostgreSQL 16+ / Rule 158B / Schedule T GMP / DPDPA 2023

-- Enable Trigram extension for fuzzy botanical searches
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Domain Check Constraints

-- 1. Inventory & Stock Protection
ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_stock_positive" CHECK ("stock_quantity" >= 0);

ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_pricing" CHECK ("retail_mrp" >= 0 AND "selling_price" >= 0 AND "selling_price" <= "retail_mrp");

ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_moq" CHECK ("base_moq" >= 1);

-- 2. Statutory PAN & GSTIN Validation
ALTER TABLE "organizations" 
  ADD CONSTRAINT "chk_organizations_pan_format" CHECK ("pan_number" ~ '^[A-Z]{5}[0-9]{4}[A-Z]{1}$');

ALTER TABLE "organizations" 
  ADD CONSTRAINT "chk_organizations_gstin_format" CHECK ("gstin" IS NULL OR "gstin" ~ '^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$');

ALTER TABLE "organizations" 
  ADD CONSTRAINT "chk_organizations_verification_level" CHECK ("verification_level" >= 1 AND "verification_level" <= 4);

-- 3. Product & Verification Levels
ALTER TABLE "products" 
  ADD CONSTRAINT "chk_products_verification_level" CHECK ("verification_level" >= 1 AND "verification_level" <= 4);

-- 4. Statutory Document Vault Guardrails (Max 15MB)
ALTER TABLE "documents" 
  ADD CONSTRAINT "chk_documents_max_filesize" CHECK ("file_size_bytes" > 0 AND "file_size_bytes" <= 15728640);

-- 5. Customer Review Integrity (1 to 5 Stars)
ALTER TABLE "reviews" 
  ADD CONSTRAINT "chk_reviews_star_rating" CHECK ("rating" >= 1 AND "rating" <= 5);

-- 6. Financial Arithmetic
ALTER TABLE "orders" 
  ADD CONSTRAINT "chk_orders_amounts_positive" CHECK ("subtotal_amount" >= 0 AND "tax_amount" >= 0 AND "grand_total" >= 0);

ALTER TABLE "payments" 
  ADD CONSTRAINT "chk_payments_amount_positive" CHECK ("amount_paise" > 0);

-- High-Performance GIN & Composite Indexes for Full-Text Botanical & Catalog Search
CREATE INDEX IF NOT EXISTS "idx_products_gin_trgm_search" 
  ON "products" USING gin ("title" gin_trgm_ops, "ayurvedic_name" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "idx_products_gin_latin_actives" 
  ON "products" USING gin ("latin_binomials");

CREATE INDEX IF NOT EXISTS "idx_cases_composite_consultant_sla" 
  ON "regulatory_cases" ("assigned_consultant_id", "current_stage", "sla_deadline");

CREATE INDEX IF NOT EXISTS "idx_audit_logs_actor_resource_created" 
  ON "audit_logs" ("actor_id", "resource_type", "created_at" DESC);

