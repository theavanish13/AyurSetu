-- CreateEnum
CREATE TYPE "WholesaleEnquiryStatus" AS ENUM ('NEW', 'FORWARDED', 'QUOTED', 'CLOSED');

-- CreateEnum
CREATE TYPE "WholesaleBuyerType" AS ENUM ('DISTRIBUTOR', 'RETAILER', 'WHOLESALER', 'CLINIC', 'EXPORTER');

-- CreateTable
CREATE TABLE "wholesale_enquiries" (
    "id" UUID NOT NULL,
    "reference_number" VARCHAR(30) NOT NULL,
    "status" "WholesaleEnquiryStatus" NOT NULL DEFAULT 'NEW',
    "business_name" VARCHAR(255) NOT NULL,
    "contact_person" VARCHAR(150) NOT NULL,
    "mobile" VARCHAR(20) NOT NULL,
    "email" VARCHAR(255),
    "delivery_city" VARCHAR(100),
    "business_type" "WholesaleBuyerType" NOT NULL DEFAULT 'DISTRIBUTOR',
    "message" TEXT,
    "assigned_to_id" UUID,
    "internal_notes" TEXT,
    "forwarded_at" TIMESTAMPTZ,
    "closed_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "wholesale_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wholesale_enquiry_items" (
    "id" UUID NOT NULL,
    "enquiry_id" UUID NOT NULL,
    "product_id" UUID,
    "product_name" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "wholesale_enquiry_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "wholesale_enquiries_reference_number_key" ON "wholesale_enquiries"("reference_number");

-- CreateIndex
CREATE INDEX "wholesale_enquiries_status_created_at_idx" ON "wholesale_enquiries"("status", "created_at");

-- CreateIndex
CREATE INDEX "wholesale_enquiries_email_idx" ON "wholesale_enquiries"("email");

-- CreateIndex
CREATE INDEX "wholesale_enquiries_mobile_idx" ON "wholesale_enquiries"("mobile");

-- CreateIndex
CREATE INDEX "wholesale_enquiry_items_enquiry_id_idx" ON "wholesale_enquiry_items"("enquiry_id");

-- CreateIndex
CREATE INDEX "wholesale_enquiry_items_product_id_idx" ON "wholesale_enquiry_items"("product_id");

-- AddForeignKey
ALTER TABLE "wholesale_enquiries" ADD CONSTRAINT "wholesale_enquiries_assigned_to_id_fkey" FOREIGN KEY ("assigned_to_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_enquiry_items" ADD CONSTRAINT "wholesale_enquiry_items_enquiry_id_fkey" FOREIGN KEY ("enquiry_id") REFERENCES "wholesale_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_enquiry_items" ADD CONSTRAINT "wholesale_enquiry_items_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

