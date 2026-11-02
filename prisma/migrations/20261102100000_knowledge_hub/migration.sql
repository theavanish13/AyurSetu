-- CreateEnum
CREATE TYPE "KnowledgeCategory" AS ENUM ('LICENSING', 'CLASSIFICATION', 'LABELLING', 'SUPPLEMENTS', 'EXPORT', 'MARKETPLACE');

-- CreateEnum
CREATE TYPE "KnowledgeContentType" AS ENUM ('GUIDE', 'CHECKLIST');

-- CreateEnum
CREATE TYPE "KnowledgeArticleStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateTable
CREATE TABLE "knowledge_articles" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(160) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "summary" VARCHAR(500) NOT NULL,
    "body" TEXT NOT NULL,
    "checklist_groups" JSONB,
    "category" "KnowledgeCategory" NOT NULL,
    "content_type" "KnowledgeContentType" NOT NULL DEFAULT 'GUIDE',
    "status" "KnowledgeArticleStatus" NOT NULL DEFAULT 'DRAFT',
    "cover_image" VARCHAR(500),
    "read_minutes" SMALLINT NOT NULL DEFAULT 5,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "tags" TEXT[],
    "related_service_slug" VARCHAR(100),
    "author_name" VARCHAR(150) NOT NULL DEFAULT 'AyurSetu Regulatory Team',
    "author_id" UUID,
    "meta_title" VARCHAR(160),
    "meta_description" VARCHAR(320),
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "published_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "knowledge_articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "knowledge_articles_slug_key" ON "knowledge_articles"("slug");

-- CreateIndex
CREATE INDEX "knowledge_articles_status_published_at_idx" ON "knowledge_articles"("status", "published_at");

-- CreateIndex
CREATE INDEX "knowledge_articles_category_status_idx" ON "knowledge_articles"("category", "status");

-- CreateIndex
CREATE INDEX "knowledge_articles_content_type_status_idx" ON "knowledge_articles"("content_type", "status");

-- CreateIndex
CREATE INDEX "knowledge_articles_is_featured_idx" ON "knowledge_articles"("is_featured");

-- AddForeignKey
ALTER TABLE "knowledge_articles" ADD CONSTRAINT "knowledge_articles_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
