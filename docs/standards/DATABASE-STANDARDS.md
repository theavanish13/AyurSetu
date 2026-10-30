# AyurSetu Database Design & Prisma Standards

**Version:** 1.0.0  
**Effective Date:** October 2026  
**Target Database:** PostgreSQL 16+  
**ORM:** Prisma 6+ (`prisma/schema.prisma`)  

---

## 1. Naming & Case Conventions

| Element | Database Level | Prisma Model Level | Example |
|---|---|---|---|
| **Tables / Models** | `snake_case` (plural) | `PascalCase` (singular) with `@@map` | `model ProductListing { ... @@map("product_listings") }` |
| **Columns / Fields** | `snake_case` | `camelCase` with `@map` | `batchNumber String @map("batch_number")` |
| **Primary Keys** | `id` (UUID v4) | `id String @id @default(uuid())` | `id String @id @default(uuid())` |
| **Foreign Keys** | `<entity>_id` | `<entity>Id String @map("<entity>_id")` | `organizationId String @map("organization_id")` |
| **Enums** | `SCREAMING_SNAKE_CASE` | `PascalCase` with `SCREAMING_SNAKE_CASE` values | `enum OrderStatus { PENDING, CONFIRMED }` |

---

## 2. Standard Audit & Lifecycle Fields

Every core domain entity must include the standard lifecycle tracking attributes:

```prisma
createdAt   DateTime  @default(now()) @map("created_at")
updatedAt   DateTime  @updatedAt @map("updated_at")
deletedAt   DateTime? @map("deleted_at") // Soft delete timestamp
createdById String?   @map("created_by_id")
updatedById String?   @map("updated_by_id")
```

---

## 3. Multi-Tenancy & Data Isolation

AyurSetu is a multi-tenant platform spanning manufacturers, brand owners, distributors, and consultants.

1. **Explicit Organization Ownership:** Every tenant-specific table must contain an indexed `organizationId` foreign key.
2. **Compound Indexes:** Provide compound indexes on `[organizationId, createdAt]` and `[organizationId, status]` for high-frequency queries.
3. **No Cross-Tenant Queries:** Queries must always filter by `where: { organizationId, deletedAt: null }`.

---

## 4. Indexing & Query Optimization

* **Foreign Keys:** Always index foreign key columns explicitly.
* **Unique Constraints:** Enforce business integrity at the database level:
  * `@@unique([organizationId, registrationNumber])`
  * `@@unique([productId, sku])`
* **Partial Indexes:** For soft-deletes, ensure uniqueness only for active records where supported.

---

## 5. Transactions & Concurrency

* **Atomic Transactions:** Any business operation that alters more than one table must be wrapped in a Prisma interactive transaction:
  ```typescript
  await prisma.$transaction(async (tx) => {
    // 1. Create Order
    // 2. Create Order Items
    // 3. Deduct Inventory
    // 4. Record Audit Log
  });
  ```
* **Optimistic Locking:** High-concurrency entities (like Inventory and Quotations) should track an integer `version` column to detect concurrent modification conflicts.

---

## 6. Migration Policies

1. **No Manual DDL:** All schema modifications must be executed via `npx prisma migrate dev --name <descriptive_name>`.
2. **Reversible Migrations:** When drafting migrations, ensure non-destructive field additions and maintain backwards compatibility during rollouts.
3. **Seeding:** Seed data in `prisma/seed.ts` must be idempotent (using `upsert` operations).
