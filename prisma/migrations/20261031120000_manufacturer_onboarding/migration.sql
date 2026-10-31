-- CreateEnum
CREATE TYPE "SellerRegistrationRole" AS ENUM ('MANUFACTURER', 'BRAND_OWNER', 'DISTRIBUTOR');

-- CreateEnum
CREATE TYPE "SellerPlan" AS ENUM ('STARTER', 'GROWTH', 'ENTERPRISE');

-- CreateEnum
CREATE TYPE "ManufacturerLicenceType" AS ENUM ('ASU_DRUG_MANUFACTURING', 'LOAN_LICENCE', 'FSSAI', 'COSMETIC_MANUFACTURING', 'NOT_LICENSED');

-- CreateEnum
CREATE TYPE "ManufacturerApplicationStatus" AS ENUM ('SUBMITTED', 'UNDER_REVIEW', 'CORRECTIONS_REQUESTED', 'APPROVED', 'REJECTED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "OnboardingDocumentType" AS ENUM ('PAN_CARD', 'GST_CERTIFICATE', 'MANUFACTURING_LICENCE', 'LOAN_LICENCE', 'FACILITY_ADDRESS_PROOF', 'GMP_CERTIFICATE', 'OTHER');

-- CreateEnum
CREATE TYPE "OnboardingDocumentStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateTable
CREATE TABLE "manufacturer_applications" (
    "id" UUID NOT NULL,
    "reference_number" VARCHAR(30) NOT NULL,
    "registration_role" "SellerRegistrationRole" NOT NULL DEFAULT 'MANUFACTURER',
    "seller_plan" "SellerPlan" NOT NULL DEFAULT 'STARTER',
    "status" "ManufacturerApplicationStatus" NOT NULL DEFAULT 'SUBMITTED',
    "verification_level" SMALLINT NOT NULL DEFAULT 1,
    "applicant_user_id" UUID,
    "organization_id" UUID,
    "full_name" VARCHAR(150) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "mobile" VARCHAR(20) NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "trade_name" VARCHAR(255),
    "constitution" "BusinessConstitution" NOT NULL DEFAULT 'PVT_LTD',
    "pan_number" VARCHAR(10) NOT NULL,
    "gstin" VARCHAR(15),
    "registered_address" TEXT NOT NULL,
    "city" VARCHAR(100),
    "state" VARCHAR(100) NOT NULL,
    "postal_code" VARCHAR(20),
    "contact_person" VARCHAR(150) NOT NULL,
    "authorised_representative" VARCHAR(150) NOT NULL,
    "facility_address" TEXT NOT NULL,
    "licence_type" "ManufacturerLicenceType" NOT NULL DEFAULT 'NOT_LICENSED',
    "licence_number" VARCHAR(100),
    "issuing_authority" VARCHAR(150),
    "licence_valid_until" DATE,
    "certifications" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "product_categories" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "needs_licensing_support" BOOLEAN NOT NULL DEFAULT false,
    "reviewer_notes" TEXT,
    "corrections_requested" TEXT,
    "rejection_reason" TEXT,
    "reviewed_by_id" UUID,
    "reviewed_at" TIMESTAMPTZ,
    "consent_accepted_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submitted_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "manufacturer_applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "manufacturer_application_documents" (
    "id" UUID NOT NULL,
    "application_id" UUID NOT NULL,
    "document_type" "OnboardingDocumentType" NOT NULL,
    "file_name" VARCHAR(255) NOT NULL,
    "mime_type" VARCHAR(100) NOT NULL,
    "file_size_bytes" INTEGER NOT NULL,
    "sha256_checksum" VARCHAR(64),
    "s3_key" TEXT,
    "version" INTEGER NOT NULL DEFAULT 1,
    "status" "OnboardingDocumentStatus" NOT NULL DEFAULT 'PENDING',
    "rejection_reason" TEXT,
    "reviewed_at" TIMESTAMPTZ,
    "uploaded_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "manufacturer_application_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "manufacturer_application_events" (
    "id" UUID NOT NULL,
    "application_id" UUID NOT NULL,
    "action" VARCHAR(60) NOT NULL,
    "from_status" "ManufacturerApplicationStatus",
    "to_status" "ManufacturerApplicationStatus",
    "note" TEXT,
    "actor_id" UUID,
    "actor_label" VARCHAR(100),
    "is_public" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "manufacturer_application_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "manufacturer_applications_reference_number_key" ON "manufacturer_applications"("reference_number");

-- CreateIndex
CREATE INDEX "manufacturer_applications_status_submitted_at_idx" ON "manufacturer_applications"("status", "submitted_at");

-- CreateIndex
CREATE INDEX "manufacturer_applications_email_idx" ON "manufacturer_applications"("email");

-- CreateIndex
CREATE INDEX "manufacturer_applications_pan_number_idx" ON "manufacturer_applications"("pan_number");

-- CreateIndex
CREATE INDEX "manufacturer_applications_organization_id_idx" ON "manufacturer_applications"("organization_id");

-- CreateIndex
CREATE INDEX "manufacturer_application_documents_application_id_document__idx" ON "manufacturer_application_documents"("application_id", "document_type");

-- CreateIndex
CREATE INDEX "manufacturer_application_events_application_id_created_at_idx" ON "manufacturer_application_events"("application_id", "created_at");

-- AddForeignKey
ALTER TABLE "manufacturer_applications" ADD CONSTRAINT "manufacturer_applications_applicant_user_id_fkey" FOREIGN KEY ("applicant_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "manufacturer_applications" ADD CONSTRAINT "manufacturer_applications_reviewed_by_id_fkey" FOREIGN KEY ("reviewed_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "manufacturer_applications" ADD CONSTRAINT "manufacturer_applications_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "manufacturer_application_documents" ADD CONSTRAINT "manufacturer_application_documents_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "manufacturer_applications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "manufacturer_application_events" ADD CONSTRAINT "manufacturer_application_events_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "manufacturer_applications"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "manufacturer_application_events" ADD CONSTRAINT "manufacturer_application_events_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

