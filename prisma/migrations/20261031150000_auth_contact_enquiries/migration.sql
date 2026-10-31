-- CreateEnum
CREATE TYPE "EnquiryTopic" AS ENUM ('REGULATORY', 'MARKETPLACE', 'DISTRIBUTOR', 'OTHER');

-- CreateEnum
CREATE TYPE "EnquiryStatus" AS ENUM ('NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED');

-- CreateTable
CREATE TABLE "login_throttles" (
    "identifier" VARCHAR(255) NOT NULL,
    "failed_attempts" SMALLINT NOT NULL DEFAULT 0,
    "locked_until" TIMESTAMPTZ,
    "last_failed_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "login_throttles_pkey" PRIMARY KEY ("identifier")
);

-- CreateTable
CREATE TABLE "contact_enquiries" (
    "id" UUID NOT NULL,
    "reference_number" VARCHAR(30) NOT NULL,
    "topic" "EnquiryTopic" NOT NULL DEFAULT 'OTHER',
    "status" "EnquiryStatus" NOT NULL DEFAULT 'NEW',
    "full_name" VARCHAR(150) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "mobile" VARCHAR(20) NOT NULL,
    "company_name" VARCHAR(255),
    "service_slug" VARCHAR(100),
    "preferred_callback_date" DATE,
    "message" TEXT NOT NULL,
    "attachments" JSONB,
    "assigned_to_id" UUID,
    "internal_notes" TEXT,
    "resolved_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "contact_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "contact_enquiries_reference_number_key" ON "contact_enquiries"("reference_number");

-- CreateIndex
CREATE INDEX "contact_enquiries_status_created_at_idx" ON "contact_enquiries"("status", "created_at");

-- CreateIndex
CREATE INDEX "contact_enquiries_topic_idx" ON "contact_enquiries"("topic");

-- CreateIndex
CREATE INDEX "contact_enquiries_email_idx" ON "contact_enquiries"("email");

-- AddForeignKey
ALTER TABLE "contact_enquiries" ADD CONSTRAINT "contact_enquiries_assigned_to_id_fkey" FOREIGN KEY ("assigned_to_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

