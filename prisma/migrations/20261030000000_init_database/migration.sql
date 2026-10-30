-- ==============================================================================
-- AYURSETU ENTERPRISE DATABASE MIGRATION
-- Migration: 20261030000000_init_database
-- Statutory Compliance: Drugs & Cosmetics Act (Rule 158B, Rule 161, Schedule T GMP, Schedule E1)
-- Data Protection: Digital Personal Data Protection Act (DPDPA 2023)
-- Database Engine: PostgreSQL 16+
-- ==============================================================================

-- Enable Extensions
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "PlatformRole" AS ENUM ('SUPER_ADMIN', 'REGULATORY_ADMIN', 'MARKETPLACE_ADMIN', 'COMPLIANCE_OFFICER', 'SENIOR_CONSULTANT', 'VAIDYA', 'MANUFACTURER_ADMIN', 'DISTRIBUTOR_ADMIN', 'CONSUMER');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'PENDING_VERIFICATION', 'SUSPENDED', 'DEACTIVATED');

-- CreateEnum
CREATE TYPE "BusinessConstitution" AS ENUM ('PROPRIETORSHIP', 'PARTNERSHIP', 'LLP', 'PVT_LTD', 'PUBLIC_LTD', 'TRUST');

-- CreateEnum
CREATE TYPE "OrgRole" AS ENUM ('ORG_OWNER', 'ORG_ADMIN', 'REGULATORY_OFFICER', 'QUALITY_MANAGER', 'SALES_MANAGER', 'MEMBER');

-- CreateEnum
CREATE TYPE "OrganizationStatus" AS ENUM ('ACTIVE', 'PENDING', 'SUSPENDED', 'REJECTED');

-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('SUBMITTED', 'CONVERTED_TO_CASE', 'REJECTED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "CaseStage" AS ENUM ('APPLICATION_SUBMITTED', 'DOCUMENT_VERIFICATION', 'TECHNICAL_REVIEW', 'QUERY_RAISED', 'QUERY_RESPONDED', 'STATUTORY_FILING', 'INSPECTION_SCHEDULED', 'SCRUTINY_PASSED', 'LICENSE_GRANTED', 'CASE_COMPLETED');

-- CreateEnum
CREATE TYPE "QuotationStatus" AS ENUM ('DRAFT', 'SENT', 'ACCEPTED', 'PAID', 'REVISED');

-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('FORM_25D_LICENSE', 'SCHEDULE_T_GMP', 'NABL_COA_REPORT', 'GST_CERTIFICATE', 'PAN_CARD', 'FORMULATION_MASTER');

-- CreateEnum
CREATE TYPE "DocumentVerificationStatus" AS ENUM ('QUARANTINE', 'CLEAN', 'VERIFIED', 'REJECTED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "VerificationSubmissionStatus" AS ENUM ('PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "FormulationType" AS ENUM ('CLASSICAL', 'PATENT_PROPRIETARY', 'COSMETIC', 'FOOD_SUPPLEMENT');

-- CreateEnum
CREATE TYPE "ProductStatus" AS ENUM ('DRAFT', 'UNDER_REVIEW', 'PUBLISHED', 'REJECTED', 'DELISTED');

-- CreateEnum
CREATE TYPE "RfqStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'QUOTES_RECEIVED', 'ACCEPTED', 'CLOSED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "SupplierQuoteStatus" AS ENUM ('SUBMITTED', 'SHORTLISTED', 'ACCEPTED', 'REJECTED');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('ORDER_PLACED', 'PACKED', 'COURIER', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "OrderType" AS ENUM ('B2C', 'B2B_WHOLESALE');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('CREATED', 'AUTHORIZED', 'CAPTURED', 'REFUNDED', 'FAILED');

-- CreateEnum
CREATE TYPE "EscrowStatus" AS ENUM ('HELD', 'DISBURSED', 'REFUNDED');

-- CreateEnum
CREATE TYPE "PayoutStatus" AS ENUM ('PROCESSED', 'FAILED');

-- CreateEnum
CREATE TYPE "MilestoneStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED');

-- CreateEnum
CREATE TYPE "OtpPurpose" AS ENUM ('REGISTRATION', 'LOGIN_2FA', 'LICENSE_SUBMIT', 'PASSWORD_RESET');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(20),
    "password_hash" VARCHAR(255) NOT NULL,
    "first_name" VARCHAR(100) NOT NULL,
    "last_name" VARCHAR(100) NOT NULL,
    "platform_role" "PlatformRole" NOT NULL DEFAULT 'CONSUMER',
    "status" "UserStatus" NOT NULL DEFAULT 'ACTIVE',
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "phone_verified" BOOLEAN NOT NULL DEFAULT false,
    "avatar_url" TEXT,
    "deleted_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organizations" (
    "id" UUID NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "trade_name" VARCHAR(255) NOT NULL,
    "constitution" "BusinessConstitution" NOT NULL DEFAULT 'PVT_LTD',
    "pan_number" VARCHAR(10) NOT NULL,
    "gstin" VARCHAR(15),
    "ayush_license_no" VARCHAR(100),
    "license_valid_until" DATE,
    "address_line1" VARCHAR(255),
    "address_line2" VARCHAR(255),
    "city" VARCHAR(100),
    "state" VARCHAR(100),
    "postal_code" VARCHAR(20),
    "verification_level" SMALLINT NOT NULL DEFAULT 1,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "status" "OrganizationStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organization_members" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "role" "OrgRole" NOT NULL DEFAULT 'MEMBER',
    "status" VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "organization_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_sessions" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "ip_address" VARCHAR(45),
    "user_agent" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "last_active_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refresh_tokens" (
    "id" UUID NOT NULL,
    "session_id" UUID NOT NULL,
    "family_id" UUID NOT NULL,
    "token_hash" VARCHAR(64) NOT NULL,
    "is_used" BOOLEAN NOT NULL DEFAULT false,
    "is_revoked" BOOLEAN NOT NULL DEFAULT false,
    "expires_at" TIMESTAMPTZ NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otp_verifications" (
    "id" UUID NOT NULL,
    "identifier" VARCHAR(255) NOT NULL,
    "otp_hash" VARCHAR(64) NOT NULL,
    "purpose" "OtpPurpose" NOT NULL,
    "attempts_remaining" SMALLINT NOT NULL DEFAULT 5,
    "expires_at" TIMESTAMPTZ NOT NULL,
    "is_consumed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "otp_verifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" VARCHAR(50) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "is_system" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permissions" (
    "id" VARCHAR(100) NOT NULL,
    "module" VARCHAR(50) NOT NULL,
    "action" VARCHAR(50) NOT NULL,
    "description" TEXT,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "role_id" VARCHAR(50) NOT NULL,
    "permission_id" VARCHAR(100) NOT NULL,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("role_id","permission_id")
);

-- CreateTable
CREATE TABLE "regulatory_services" (
    "id" VARCHAR(30) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "short_description" TEXT,
    "statutory_rule" VARCHAR(100) NOT NULL,
    "base_consulting_fee" DECIMAL(12,2) NOT NULL,
    "estimated_govt_fee" DECIMAL(12,2) NOT NULL,
    "standard_turnaround_days" INTEGER NOT NULL DEFAULT 15,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "regulatory_services_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "regulatory_applications" (
    "id" UUID NOT NULL,
    "application_number" VARCHAR(50) NOT NULL,
    "applicant_id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "service_id" VARCHAR(30) NOT NULL,
    "state_ayush_authority" VARCHAR(100),
    "intake_payload" JSONB NOT NULL,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'SUBMITTED',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "regulatory_applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "regulatory_cases" (
    "id" UUID NOT NULL,
    "case_number" VARCHAR(50) NOT NULL,
    "application_id" UUID,
    "organization_id" UUID NOT NULL,
    "service_id" VARCHAR(30) NOT NULL,
    "assigned_consultant_id" UUID,
    "current_stage" "CaseStage" NOT NULL DEFAULT 'APPLICATION_SUBMITTED',
    "sla_deadline" TIMESTAMPTZ NOT NULL,
    "statutory_application_no" VARCHAR(100),
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "regulatory_cases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "case_activities" (
    "id" UUID NOT NULL,
    "case_id" UUID NOT NULL,
    "actor_id" UUID NOT NULL,
    "from_stage" "CaseStage",
    "to_stage" "CaseStage",
    "message" TEXT NOT NULL,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "case_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "case_quotations" (
    "id" UUID NOT NULL,
    "case_id" UUID NOT NULL,
    "quotation_number" VARCHAR(50) NOT NULL,
    "consulting_fee" DECIMAL(12,2) NOT NULL,
    "government_fee" DECIMAL(12,2) NOT NULL,
    "gst_amount" DECIMAL(12,2) NOT NULL,
    "total_amount" DECIMAL(12,2) NOT NULL,
    "status" "QuotationStatus" NOT NULL DEFAULT 'DRAFT',
    "accepted_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "case_quotations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quotation_milestones" (
    "id" UUID NOT NULL,
    "quotation_id" UUID NOT NULL,
    "milestone_name" VARCHAR(100) NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "status" "MilestoneStatus" NOT NULL DEFAULT 'PENDING',
    "due_date" TIMESTAMPTZ,

    CONSTRAINT "quotation_milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documents" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "uploaded_by_id" UUID NOT NULL,
    "document_type" "DocumentType" NOT NULL,
    "file_name" VARCHAR(255) NOT NULL,
    "s3_key" TEXT NOT NULL,
    "mime_type" VARCHAR(100) NOT NULL,
    "file_size_bytes" INTEGER NOT NULL,
    "sha256_checksum" VARCHAR(64) NOT NULL,
    "verification_status" "DocumentVerificationStatus" NOT NULL DEFAULT 'QUARANTINE',
    "verified_by_id" UUID,
    "verified_at" TIMESTAMPTZ,
    "rejection_reason" TEXT,
    "expiry_date" DATE,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document_versions" (
    "id" UUID NOT NULL,
    "document_id" UUID NOT NULL,
    "version_number" INTEGER NOT NULL DEFAULT 1,
    "s3_key" TEXT NOT NULL,
    "sha256_checksum" VARCHAR(64) NOT NULL,
    "archived_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "document_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document_audits" (
    "id" UUID NOT NULL,
    "document_id" UUID NOT NULL,
    "actor_id" UUID NOT NULL,
    "action" VARCHAR(50) NOT NULL,
    "ip_address" VARCHAR(45),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "document_audits_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification_submissions" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "submitted_by_id" UUID NOT NULL,
    "target_level" SMALLINT NOT NULL DEFAULT 3,
    "form_25d_doc_id" UUID,
    "gmp_doc_id" UUID,
    "nabl_coa_doc_id" UUID,
    "status" "VerificationSubmissionStatus" NOT NULL DEFAULT 'PENDING',
    "reviewed_by_id" UUID,
    "decision_notes" TEXT,
    "reviewed_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "verification_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" VARCHAR(50) NOT NULL,
    "slug" VARCHAR(100),
    "title" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "parent_id" VARCHAR(50),
    "display_order" SMALLINT NOT NULL DEFAULT 0,
    "icon_url" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "brands" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "slug" VARCHAR(100) NOT NULL,
    "logo_url" TEXT,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "brands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "brand_id" UUID,
    "category_id" VARCHAR(50) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "ayurvedic_name" VARCHAR(255) NOT NULL,
    "short_description" TEXT,
    "full_description" TEXT,
    "classical_reference" VARCHAR(255),
    "latin_binomials" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "formulation_type" "FormulationType" NOT NULL DEFAULT 'CLASSICAL',
    "dosage_form" VARCHAR(100),
    "indications" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "contraindications" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "contains_schedule_e1" BOOLEAN NOT NULL DEFAULT false,
    "schedule_e1_notes" TEXT,
    "ayush_license_no" VARCHAR(100),
    "verification_level" SMALLINT NOT NULL DEFAULT 1,
    "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "ProductStatus" NOT NULL DEFAULT 'DRAFT',
    "rejection_reason" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_variants" (
    "id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "sku" VARCHAR(100) NOT NULL,
    "barcode" VARCHAR(50),
    "packaging_size" VARCHAR(100) NOT NULL,
    "retail_mrp" DECIMAL(10,2) NOT NULL,
    "selling_price" DECIMAL(10,2) NOT NULL,
    "base_moq" INTEGER NOT NULL DEFAULT 1,
    "bulk_5x_discount_pct" DECIMAL(5,2) NOT NULL DEFAULT 8.00,
    "stock_quantity" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "product_variants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "batch_coas" (
    "id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "batch_number" VARCHAR(100) NOT NULL,
    "manufacturing_date" DATE NOT NULL,
    "expiry_date" DATE NOT NULL,
    "nabl_lab_name" VARCHAR(255) NOT NULL,
    "nabl_report_no" VARCHAR(100) NOT NULL,
    "heavy_metals_pass" BOOLEAN NOT NULL DEFAULT true,
    "microbiological_pass" BOOLEAN NOT NULL DEFAULT true,
    "pesticide_residues_pass" BOOLEAN NOT NULL DEFAULT true,
    "assay_parameters" JSONB,
    "document_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "batch_coas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_moderation_logs" (
    "id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "auditor_id" UUID NOT NULL,
    "action" VARCHAR(50) NOT NULL,
    "comments" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "product_moderation_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "warehouses" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "address_line1" VARCHAR(255) NOT NULL,
    "address_line2" VARCHAR(255),
    "city" VARCHAR(100) NOT NULL,
    "state" VARCHAR(100) NOT NULL,
    "postal_code" VARCHAR(20) NOT NULL,
    "contact_name" VARCHAR(150),
    "contact_phone" VARCHAR(20),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "warehouses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inventory_items" (
    "id" UUID NOT NULL,
    "warehouse_id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "batch_number" VARCHAR(100),
    "quantity_on_hand" INTEGER NOT NULL DEFAULT 0,
    "quantity_reserved" INTEGER NOT NULL DEFAULT 0,
    "reorder_threshold" INTEGER NOT NULL DEFAULT 10,
    "reorder_quantity" INTEGER NOT NULL DEFAULT 50,
    "aisle_location" VARCHAR(50),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inventory_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reviews" (
    "id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "rating" SMALLINT NOT NULL,
    "comment" TEXT,
    "is_verified_buyer" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comparison_trays" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "product_ids" UUID[] DEFAULT ARRAY[]::UUID[],
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "comparison_trays_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wholesale_price_tiers" (
    "id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "min_quantity" INTEGER NOT NULL,
    "unit_price" DECIMAL(10,2) NOT NULL,
    "discount_percentage" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "wholesale_price_tiers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rfqs" (
    "id" UUID NOT NULL,
    "reference_no" VARCHAR(50) NOT NULL,
    "buyer_organization_id" UUID NOT NULL,
    "title" VARCHAR(255),
    "status" "RfqStatus" NOT NULL DEFAULT 'DRAFT',
    "target_delivery_date" DATE NOT NULL,
    "payment_terms" VARCHAR(100) NOT NULL DEFAULT '30_DAYS_ESCROW',
    "delivery_state" VARCHAR(100) NOT NULL,
    "delivery_pincode" VARCHAR(20),
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rfqs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rfq_items" (
    "id" UUID NOT NULL,
    "rfq_id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "target_quantity" INTEGER NOT NULL,
    "target_unit_price" DECIMAL(10,2),
    "packaging_spec" TEXT,

    CONSTRAINT "rfq_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "supplier_quotes" (
    "id" UUID NOT NULL,
    "quote_number" VARCHAR(50),
    "rfq_id" UUID NOT NULL,
    "supplier_organization_id" UUID NOT NULL,
    "quoted_unit_price" DECIMAL(12,2) NOT NULL,
    "moq_offered" INTEGER DEFAULT 1,
    "lead_time_days" INTEGER NOT NULL,
    "quote_validity_date" DATE NOT NULL,
    "status" "SupplierQuoteStatus" NOT NULL DEFAULT 'SUBMITTED',
    "notes" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "supplier_quotes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_orders" (
    "id" UUID NOT NULL,
    "po_number" VARCHAR(50) NOT NULL,
    "rfq_id" UUID NOT NULL,
    "quote_id" UUID NOT NULL,
    "buyer_org_id" UUID NOT NULL,
    "supplier_org_id" UUID NOT NULL,
    "total_amount" DECIMAL(12,2) NOT NULL,
    "advance_amount" DECIMAL(12,2) DEFAULT 0.00,
    "gst_amount" DECIMAL(12,2) NOT NULL,
    "delivery_terms" VARCHAR(100),
    "status" VARCHAR(30) NOT NULL DEFAULT 'ISSUED',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "purchase_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_milestones" (
    "id" UUID NOT NULL,
    "po_id" UUID NOT NULL,
    "milestone_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "target_date" DATE,
    "status" "MilestoneStatus" NOT NULL DEFAULT 'PENDING',
    "proof_document_id" UUID,
    "completed_at" TIMESTAMPTZ,

    CONSTRAINT "production_milestones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "carts" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "session_token" VARCHAR(100),
    "reservation_expires_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "carts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cart_items" (
    "id" UUID NOT NULL,
    "cart_id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unit_price" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "cart_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" UUID NOT NULL,
    "order_number" VARCHAR(50) NOT NULL,
    "customer_id" UUID NOT NULL,
    "organization_id" UUID,
    "order_type" "OrderType" NOT NULL DEFAULT 'B2C',
    "status" "OrderStatus" NOT NULL DEFAULT 'ORDER_PLACED',
    "subtotal_amount" DECIMAL(12,2) NOT NULL,
    "tax_amount" DECIMAL(12,2) NOT NULL,
    "shipping_amount" DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    "grand_total" DECIMAL(12,2) NOT NULL,
    "shipping_address" JSONB NOT NULL,
    "billing_address" JSONB,
    "gstin" VARCHAR(15),
    "awb_number" VARCHAR(100),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_items" (
    "id" UUID NOT NULL,
    "order_id" UUID NOT NULL,
    "variant_id" UUID NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unit_price" DECIMAL(10,2) NOT NULL,
    "tax_rate_pct" DECIMAL(5,2) NOT NULL,
    "batch_coa_id" UUID,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_tracking_events" (
    "id" UUID NOT NULL,
    "order_id" UUID NOT NULL,
    "stage" "OrderStatus" NOT NULL,
    "location" VARCHAR(150),
    "description" VARCHAR(500),
    "awb_number" VARCHAR(100),
    "courier_partner" VARCHAR(100),
    "event_timestamp" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "raw_payload" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "order_tracking_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payments" (
    "id" UUID NOT NULL,
    "order_id" UUID NOT NULL,
    "gateway" VARCHAR(30) NOT NULL DEFAULT 'RAZORPAY',
    "razorpay_order_id" VARCHAR(100) NOT NULL,
    "razorpay_payment_id" VARCHAR(100),
    "razorpay_signature" VARCHAR(255),
    "amount_paise" BIGINT NOT NULL,
    "status" "PaymentStatus" NOT NULL DEFAULT 'CREATED',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "escrow_holds" (
    "id" UUID NOT NULL,
    "order_id" UUID NOT NULL,
    "seller_org_id" UUID NOT NULL,
    "amount_held" DECIMAL(12,2) NOT NULL,
    "commission_amount" DECIMAL(12,2) NOT NULL,
    "status" "EscrowStatus" NOT NULL DEFAULT 'HELD',
    "disbursed_at" TIMESTAMPTZ,

    CONSTRAINT "escrow_holds_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payout_settlements" (
    "id" UUID NOT NULL,
    "seller_org_id" UUID NOT NULL,
    "payout_batch_id" VARCHAR(100) NOT NULL,
    "net_amount" DECIMAL(12,2) NOT NULL,
    "gst_tds_amount" DECIMAL(12,2) NOT NULL,
    "utr_number" VARCHAR(100),
    "status" "PayoutStatus" NOT NULL DEFAULT 'PROCESSED',
    "processed_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payout_settlements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL,
    "actor_id" UUID,
    "organization_id" UUID,
    "action" VARCHAR(100) NOT NULL,
    "resource_type" VARCHAR(50) NOT NULL,
    "resource_id" VARCHAR(100) NOT NULL,
    "before_state" JSONB,
    "after_state" JSONB,
    "previous_hash" VARCHAR(64),
    "current_hash" VARCHAR(64),
    "ip_address" VARCHAR(45),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_phone_idx" ON "users"("phone");

-- CreateIndex
CREATE INDEX "users_platform_role_idx" ON "users"("platform_role");

-- CreateIndex
CREATE INDEX "users_status_idx" ON "users"("status");

-- CreateIndex
CREATE UNIQUE INDEX "organizations_pan_number_key" ON "organizations"("pan_number");

-- CreateIndex
CREATE INDEX "organizations_pan_number_idx" ON "organizations"("pan_number");

-- CreateIndex
CREATE INDEX "organizations_status_idx" ON "organizations"("status");

-- CreateIndex
CREATE INDEX "organizations_verification_level_idx" ON "organizations"("verification_level");

-- CreateIndex
CREATE INDEX "organization_members_organization_id_idx" ON "organization_members"("organization_id");

-- CreateIndex
CREATE INDEX "organization_members_user_id_idx" ON "organization_members"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "organization_members_user_id_organization_id_key" ON "organization_members"("user_id", "organization_id");

-- CreateIndex
CREATE INDEX "user_sessions_user_id_idx" ON "user_sessions"("user_id");

-- CreateIndex
CREATE INDEX "refresh_tokens_family_id_idx" ON "refresh_tokens"("family_id");

-- CreateIndex
CREATE INDEX "refresh_tokens_token_hash_idx" ON "refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "otp_verifications_identifier_purpose_idx" ON "otp_verifications"("identifier", "purpose");

-- CreateIndex
CREATE UNIQUE INDEX "regulatory_applications_application_number_key" ON "regulatory_applications"("application_number");

-- CreateIndex
CREATE INDEX "regulatory_applications_organization_id_idx" ON "regulatory_applications"("organization_id");

-- CreateIndex
CREATE INDEX "regulatory_applications_service_id_idx" ON "regulatory_applications"("service_id");

-- CreateIndex
CREATE UNIQUE INDEX "regulatory_cases_case_number_key" ON "regulatory_cases"("case_number");

-- CreateIndex
CREATE UNIQUE INDEX "regulatory_cases_application_id_key" ON "regulatory_cases"("application_id");

-- CreateIndex
CREATE INDEX "regulatory_cases_organization_id_current_stage_idx" ON "regulatory_cases"("organization_id", "current_stage");

-- CreateIndex
CREATE INDEX "regulatory_cases_assigned_consultant_id_current_stage_idx" ON "regulatory_cases"("assigned_consultant_id", "current_stage");

-- CreateIndex
CREATE INDEX "regulatory_cases_sla_deadline_idx" ON "regulatory_cases"("sla_deadline");

-- CreateIndex
CREATE INDEX "case_activities_case_id_created_at_idx" ON "case_activities"("case_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "case_quotations_quotation_number_key" ON "case_quotations"("quotation_number");

-- CreateIndex
CREATE INDEX "case_quotations_case_id_idx" ON "case_quotations"("case_id");

-- CreateIndex
CREATE INDEX "quotation_milestones_quotation_id_idx" ON "quotation_milestones"("quotation_id");

-- CreateIndex
CREATE INDEX "documents_organization_id_document_type_idx" ON "documents"("organization_id", "document_type");

-- CreateIndex
CREATE INDEX "documents_verification_status_idx" ON "documents"("verification_status");

-- CreateIndex
CREATE INDEX "document_versions_document_id_idx" ON "document_versions"("document_id");

-- CreateIndex
CREATE INDEX "document_audits_document_id_created_at_idx" ON "document_audits"("document_id", "created_at");

-- CreateIndex
CREATE INDEX "verification_submissions_organization_id_status_idx" ON "verification_submissions"("organization_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE INDEX "categories_parent_id_idx" ON "categories"("parent_id");

-- CreateIndex
CREATE UNIQUE INDEX "brands_slug_key" ON "brands"("slug");

-- CreateIndex
CREATE INDEX "brands_organization_id_idx" ON "brands"("organization_id");

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- CreateIndex
CREATE INDEX "products_organization_id_status_idx" ON "products"("organization_id", "status");

-- CreateIndex
CREATE INDEX "products_category_id_status_verification_level_idx" ON "products"("category_id", "status", "verification_level");

-- CreateIndex
CREATE INDEX "products_slug_idx" ON "products"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "product_variants_sku_key" ON "product_variants"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "product_variants_barcode_key" ON "product_variants"("barcode");

-- CreateIndex
CREATE INDEX "product_variants_product_id_idx" ON "product_variants"("product_id");

-- CreateIndex
CREATE INDEX "product_variants_sku_idx" ON "product_variants"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "batch_coas_document_id_key" ON "batch_coas"("document_id");

-- CreateIndex
CREATE INDEX "batch_coas_variant_id_idx" ON "batch_coas"("variant_id");

-- CreateIndex
CREATE INDEX "batch_coas_batch_number_idx" ON "batch_coas"("batch_number");

-- CreateIndex
CREATE INDEX "product_moderation_logs_product_id_idx" ON "product_moderation_logs"("product_id");

-- CreateIndex
CREATE INDEX "warehouses_organization_id_is_active_idx" ON "warehouses"("organization_id", "is_active");

-- CreateIndex
CREATE UNIQUE INDEX "warehouses_organization_id_code_key" ON "warehouses"("organization_id", "code");

-- CreateIndex
CREATE INDEX "inventory_items_warehouse_id_idx" ON "inventory_items"("warehouse_id");

-- CreateIndex
CREATE INDEX "inventory_items_variant_id_idx" ON "inventory_items"("variant_id");

-- CreateIndex
CREATE UNIQUE INDEX "inventory_items_warehouse_id_variant_id_batch_number_key" ON "inventory_items"("warehouse_id", "variant_id", "batch_number");

-- CreateIndex
CREATE INDEX "reviews_product_id_idx" ON "reviews"("product_id");

-- CreateIndex
CREATE UNIQUE INDEX "reviews_product_id_user_id_key" ON "reviews"("product_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "comparison_trays_user_id_key" ON "comparison_trays"("user_id");

-- CreateIndex
CREATE INDEX "wholesale_price_tiers_variant_id_idx" ON "wholesale_price_tiers"("variant_id");

-- CreateIndex
CREATE UNIQUE INDEX "rfqs_reference_no_key" ON "rfqs"("reference_no");

-- CreateIndex
CREATE INDEX "rfqs_buyer_organization_id_status_idx" ON "rfqs"("buyer_organization_id", "status");

-- CreateIndex
CREATE INDEX "rfq_items_rfq_id_idx" ON "rfq_items"("rfq_id");

-- CreateIndex
CREATE UNIQUE INDEX "supplier_quotes_quote_number_key" ON "supplier_quotes"("quote_number");

-- CreateIndex
CREATE INDEX "supplier_quotes_rfq_id_status_idx" ON "supplier_quotes"("rfq_id", "status");

-- CreateIndex
CREATE INDEX "supplier_quotes_supplier_organization_id_idx" ON "supplier_quotes"("supplier_organization_id");

-- CreateIndex
CREATE UNIQUE INDEX "purchase_orders_po_number_key" ON "purchase_orders"("po_number");

-- CreateIndex
CREATE UNIQUE INDEX "purchase_orders_rfq_id_key" ON "purchase_orders"("rfq_id");

-- CreateIndex
CREATE UNIQUE INDEX "purchase_orders_quote_id_key" ON "purchase_orders"("quote_id");

-- CreateIndex
CREATE INDEX "purchase_orders_buyer_org_id_idx" ON "purchase_orders"("buyer_org_id");

-- CreateIndex
CREATE INDEX "purchase_orders_supplier_org_id_idx" ON "purchase_orders"("supplier_org_id");

-- CreateIndex
CREATE INDEX "production_milestones_po_id_idx" ON "production_milestones"("po_id");

-- CreateIndex
CREATE UNIQUE INDEX "carts_user_id_key" ON "carts"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "carts_session_token_key" ON "carts"("session_token");

-- CreateIndex
CREATE UNIQUE INDEX "cart_items_cart_id_variant_id_key" ON "cart_items"("cart_id", "variant_id");

-- CreateIndex
CREATE UNIQUE INDEX "orders_order_number_key" ON "orders"("order_number");

-- CreateIndex
CREATE INDEX "orders_customer_id_idx" ON "orders"("customer_id");

-- CreateIndex
CREATE INDEX "orders_organization_id_idx" ON "orders"("organization_id");

-- CreateIndex
CREATE INDEX "orders_status_idx" ON "orders"("status");

-- CreateIndex
CREATE INDEX "order_items_order_id_idx" ON "order_items"("order_id");

-- CreateIndex
CREATE INDEX "order_tracking_events_order_id_event_timestamp_idx" ON "order_tracking_events"("order_id", "event_timestamp");

-- CreateIndex
CREATE INDEX "order_tracking_events_awb_number_idx" ON "order_tracking_events"("awb_number");

-- CreateIndex
CREATE INDEX "payments_order_id_idx" ON "payments"("order_id");

-- CreateIndex
CREATE INDEX "payments_razorpay_order_id_idx" ON "payments"("razorpay_order_id");

-- CreateIndex
CREATE UNIQUE INDEX "escrow_holds_order_id_key" ON "escrow_holds"("order_id");

-- CreateIndex
CREATE INDEX "escrow_holds_seller_org_id_status_idx" ON "escrow_holds"("seller_org_id", "status");

-- CreateIndex
CREATE INDEX "payout_settlements_seller_org_id_idx" ON "payout_settlements"("seller_org_id");

-- CreateIndex
CREATE INDEX "audit_logs_resource_type_resource_id_idx" ON "audit_logs"("resource_type", "resource_id");

-- CreateIndex
CREATE INDEX "audit_logs_actor_id_idx" ON "audit_logs"("actor_id");

-- CreateIndex
CREATE INDEX "audit_logs_organization_id_created_at_idx" ON "audit_logs"("organization_id", "created_at");

-- AddForeignKey
ALTER TABLE "organization_members" ADD CONSTRAINT "organization_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "organization_members" ADD CONSTRAINT "organization_members_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "user_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_applications" ADD CONSTRAINT "regulatory_applications_applicant_id_fkey" FOREIGN KEY ("applicant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_applications" ADD CONSTRAINT "regulatory_applications_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_applications" ADD CONSTRAINT "regulatory_applications_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "regulatory_services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_cases" ADD CONSTRAINT "regulatory_cases_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "regulatory_applications"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_cases" ADD CONSTRAINT "regulatory_cases_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_cases" ADD CONSTRAINT "regulatory_cases_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "regulatory_services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regulatory_cases" ADD CONSTRAINT "regulatory_cases_assigned_consultant_id_fkey" FOREIGN KEY ("assigned_consultant_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_activities" ADD CONSTRAINT "case_activities_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "regulatory_cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_activities" ADD CONSTRAINT "case_activities_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_quotations" ADD CONSTRAINT "case_quotations_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "regulatory_cases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quotation_milestones" ADD CONSTRAINT "quotation_milestones_quotation_id_fkey" FOREIGN KEY ("quotation_id") REFERENCES "case_quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_uploaded_by_id_fkey" FOREIGN KEY ("uploaded_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_verified_by_id_fkey" FOREIGN KEY ("verified_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_versions" ADD CONSTRAINT "document_versions_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_audits" ADD CONSTRAINT "document_audits_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_audits" ADD CONSTRAINT "document_audits_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_submitted_by_id_fkey" FOREIGN KEY ("submitted_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_reviewed_by_id_fkey" FOREIGN KEY ("reviewed_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_form_25d_doc_id_fkey" FOREIGN KEY ("form_25d_doc_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_gmp_doc_id_fkey" FOREIGN KEY ("gmp_doc_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verification_submissions" ADD CONSTRAINT "verification_submissions_nabl_coa_doc_id_fkey" FOREIGN KEY ("nabl_coa_doc_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "brands" ADD CONSTRAINT "brands_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_brand_id_fkey" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "batch_coas" ADD CONSTRAINT "batch_coas_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "batch_coas" ADD CONSTRAINT "batch_coas_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_moderation_logs" ADD CONSTRAINT "product_moderation_logs_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_moderation_logs" ADD CONSTRAINT "product_moderation_logs_auditor_id_fkey" FOREIGN KEY ("auditor_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "warehouses" ADD CONSTRAINT "warehouses_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_warehouse_id_fkey" FOREIGN KEY ("warehouse_id") REFERENCES "warehouses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inventory_items" ADD CONSTRAINT "inventory_items_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comparison_trays" ADD CONSTRAINT "comparison_trays_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_price_tiers" ADD CONSTRAINT "wholesale_price_tiers_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rfqs" ADD CONSTRAINT "rfqs_buyer_organization_id_fkey" FOREIGN KEY ("buyer_organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rfq_items" ADD CONSTRAINT "rfq_items_rfq_id_fkey" FOREIGN KEY ("rfq_id") REFERENCES "rfqs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rfq_items" ADD CONSTRAINT "rfq_items_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supplier_quotes" ADD CONSTRAINT "supplier_quotes_rfq_id_fkey" FOREIGN KEY ("rfq_id") REFERENCES "rfqs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supplier_quotes" ADD CONSTRAINT "supplier_quotes_supplier_organization_id_fkey" FOREIGN KEY ("supplier_organization_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_rfq_id_fkey" FOREIGN KEY ("rfq_id") REFERENCES "rfqs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_quote_id_fkey" FOREIGN KEY ("quote_id") REFERENCES "supplier_quotes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_buyer_org_id_fkey" FOREIGN KEY ("buyer_org_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_supplier_org_id_fkey" FOREIGN KEY ("supplier_org_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_milestones" ADD CONSTRAINT "production_milestones_po_id_fkey" FOREIGN KEY ("po_id") REFERENCES "purchase_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_milestones" ADD CONSTRAINT "production_milestones_proof_document_id_fkey" FOREIGN KEY ("proof_document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "carts" ADD CONSTRAINT "carts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_cart_id_fkey" FOREIGN KEY ("cart_id") REFERENCES "carts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_variant_id_fkey" FOREIGN KEY ("variant_id") REFERENCES "product_variants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_batch_coa_id_fkey" FOREIGN KEY ("batch_coa_id") REFERENCES "batch_coas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_tracking_events" ADD CONSTRAINT "order_tracking_events_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "escrow_holds" ADD CONSTRAINT "escrow_holds_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "escrow_holds" ADD CONSTRAINT "escrow_holds_seller_org_id_fkey" FOREIGN KEY ("seller_org_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payout_settlements" ADD CONSTRAINT "payout_settlements_seller_org_id_fkey" FOREIGN KEY ("seller_org_id") REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;



-- ==============================================================================
-- STATUTORY INTEGRITY CONSTRAINTS (Rule 158B, Schedule T GMP, DPDPA 2023)
-- ==============================================================================

-- 1. Inventory & Stock Protection
ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_stock_positive" CHECK ("stock_quantity" >= 0);

ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_pricing" CHECK ("retail_mrp" >= 0 AND "selling_price" >= 0 AND "selling_price" <= "retail_mrp");

ALTER TABLE "product_variants" 
  ADD CONSTRAINT "chk_product_variants_moq" CHECK ("base_moq" >= 1);

ALTER TABLE "inventory_items"
  ADD CONSTRAINT "chk_inventory_items_quantities" CHECK ("quantity_on_hand" >= 0 AND "quantity_reserved" >= 0);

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

-- 6. Financial Arithmetic & B2B Tenders
ALTER TABLE "orders" 
  ADD CONSTRAINT "chk_orders_amounts_positive" CHECK ("subtotal_amount" >= 0 AND "tax_amount" >= 0 AND "grand_total" >= 0);

ALTER TABLE "payments" 
  ADD CONSTRAINT "chk_payments_amount_positive" CHECK ("amount_paise" > 0);

ALTER TABLE "rfq_items"
  ADD CONSTRAINT "chk_rfq_items_target_price_positive" CHECK ("target_unit_price" IS NULL OR "target_unit_price" > 0);

ALTER TABLE "supplier_quotes"
  ADD CONSTRAINT "chk_supplier_quotes_price_positive" CHECK ("quoted_unit_price" > 0);

-- ==============================================================================
-- HIGH-PERFORMANCE GIN & COMPOSITE INDEXES
-- ==============================================================================

-- Full-text Trigram indexes for classical formulation & botanical search
CREATE INDEX IF NOT EXISTS "idx_products_gin_trgm_search" 
  ON "products" USING gin ("title" gin_trgm_ops, "ayurvedic_name" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "idx_products_gin_latin_actives" 
  ON "products" USING gin ("latin_binomials");

CREATE INDEX IF NOT EXISTS "idx_cases_composite_consultant_sla" 
  ON "regulatory_cases" ("assigned_consultant_id", "current_stage", "sla_deadline");

CREATE INDEX IF NOT EXISTS "idx_audit_logs_actor_resource_created" 
  ON "audit_logs" ("actor_id", "resource_type", "created_at" DESC);

CREATE INDEX IF NOT EXISTS "idx_inventory_warehouse_stock" 
  ON "inventory_items" ("warehouse_id", "quantity_on_hand");

CREATE INDEX IF NOT EXISTS "idx_order_tracking_events_order_time" 
  ON "order_tracking_events" ("order_id", "event_timestamp" DESC);
