-- CreateEnum
CREATE TYPE "WholesaleQuoteStatus" AS ENUM ('SUBMITTED', 'ACCEPTED', 'DECLINED');

-- CreateTable
CREATE TABLE "wholesale_quotes" (
    "id" UUID NOT NULL,
    "quote_number" VARCHAR(30) NOT NULL,
    "enquiry_id" UUID NOT NULL,
    "supplier_name" VARCHAR(255) NOT NULL,
    "supplier_org_id" UUID,
    "lead_time_days" SMALLINT NOT NULL,
    "valid_until" DATE NOT NULL,
    "payment_terms" VARCHAR(150),
    "notes" TEXT,
    "status" "WholesaleQuoteStatus" NOT NULL DEFAULT 'SUBMITTED',
    "responded_at" TIMESTAMPTZ,
    "created_by_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "wholesale_quotes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wholesale_quote_lines" (
    "id" UUID NOT NULL,
    "quote_id" UUID NOT NULL,
    "item_id" UUID NOT NULL,
    "unit_price" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "wholesale_quote_lines_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "wholesale_quotes_quote_number_key" ON "wholesale_quotes"("quote_number");

-- CreateIndex
CREATE INDEX "wholesale_quotes_enquiry_id_status_idx" ON "wholesale_quotes"("enquiry_id", "status");

-- CreateIndex
CREATE INDEX "wholesale_quote_lines_item_id_idx" ON "wholesale_quote_lines"("item_id");

-- CreateIndex
CREATE UNIQUE INDEX "wholesale_quote_lines_quote_id_item_id_key" ON "wholesale_quote_lines"("quote_id", "item_id");

-- AddForeignKey
ALTER TABLE "wholesale_quotes" ADD CONSTRAINT "wholesale_quotes_enquiry_id_fkey" FOREIGN KEY ("enquiry_id") REFERENCES "wholesale_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_quotes" ADD CONSTRAINT "wholesale_quotes_supplier_org_id_fkey" FOREIGN KEY ("supplier_org_id") REFERENCES "organizations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_quotes" ADD CONSTRAINT "wholesale_quotes_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_quote_lines" ADD CONSTRAINT "wholesale_quote_lines_quote_id_fkey" FOREIGN KEY ("quote_id") REFERENCES "wholesale_quotes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wholesale_quote_lines" ADD CONSTRAINT "wholesale_quote_lines_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "wholesale_enquiry_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

