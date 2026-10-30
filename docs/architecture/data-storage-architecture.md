# AyurSetu Architecture – Data Storage & Caching Blueprint

**Document ID:** `AYU-ARCH-DATA-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-009`  
**Standard:** Enterprise Multi-Tenant Data Architecture (PostgreSQL 16 / Prisma ORM / Redis 7 Cluster / Redlock)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (15m Cart Reservation Lock & Catalog)  

---

## 1. Executive Summary & Storage Scope

The AyurSetu data architecture is engineered to provide bulletproof ACID consistency for regulatory legal filings, escrow orders, and wholesale RFQs, combined with sub-millisecond in-memory responsiveness for high-traffic Ayurvedic product discovery, cart reservation countdowns, and rate limiting.

The persistence tier is anchored by **PostgreSQL 16+** accessed via **Prisma ORM** with PgBouncer connection pooling, complemented by a **Redis 7** in-memory cluster serving as a distributed cache, distributed lock coordinator (Redlock), and task queue broker.

---

## 2. PostgreSQL Tiering, Connection Pooling & Index Maintenance

```mermaid
graph TD
    subgraph AppTier["NestJS Application Pods (Node.js)"]
        Pod1["API Pod 1 (Prisma Client)"]
        Pod2["API Pod 2 (Prisma Client)"]
        PodN["API Pod N (Prisma Client)"]
    end

    subgraph PoolTier["Connection Pooling (PgBouncer)"]
        PgBouncer["PgBouncer Pooler<br/>- Transaction Pooling Mode<br/>- Max Client Connections: 500<br/>- Default Pool Size per DB: 50"]
    end

    subgraph DBTier["PostgreSQL 16 Database Cluster"]
        PGPrimary["PostgreSQL Primary (Read/Write)<br/>- ACID Write Engine<br/>- Streaming Replication"]
        PGReplica["PostgreSQL Read Replica (Read-Only)<br/>- Catalog & Faceted Search Offload"]
    end

    Pod1 --> PgBouncer
    Pod2 --> PgBouncer
    PodN --> PgBouncer
    PgBouncer --> PGPrimary
    PgBouncer -.->|Read Routing| PGReplica
    PGPrimary -->|WAL Streaming Replication| PGReplica
```

### 2.1 Connection Pooling Guardrails:
* **Pool Mode:** Transaction pooling (connections returned to pool immediately after transaction completion).
* **Connection Limits:** 10–20 connections per NestJS pod; PgBouncer caps upstream connections to PostgreSQL at 100 to prevent database process thrashing.
* **Statement Timeouts:** Enforced at 5,000ms (`SET statement_timeout = '5000'`) to prevent runaway analytical queries from locking OLTP tables.

### 2.2 Schema Isolation & Index Maintenance Plan:
AyurSetu enforces multi-tenancy using the **Shared Database, Shared Schema with Tenant Discriminator** pattern. Every tenant-scoped entity (`Product`, `RegulatoryCase`, `Document`, `Inventory`, `Order`) contains a non-nullable `organization_id` column.

#### Mandatory Index Hierarchy:
1. **Compound Multi-Tenant Indices:**
   * `CREATE INDEX idx_products_org_status ON products(organization_id, status);`
   * `CREATE INDEX idx_cases_org_stage ON regulatory_cases(organization_id, current_stage);`
   * `CREATE INDEX idx_orders_org_created ON orders(organization_id, created_at DESC);`
2. **GIN Trigram Indices for Botanical & Product Search:**
   * `CREATE EXTENSION IF NOT EXISTS pg_trgm;`
   * `CREATE INDEX idx_products_search ON products USING gin (title gin_trgm_ops, ayurvedic_name gin_trgm_ops);`
3. **Automated Autovacuum Tuning:**
   * High-turnover tables (`inventory_reservations`, `audit_logs`) configure aggressive autovacuum thresholds (`autovacuum_vacuum_scale_factor = 0.05`).

---

## 3. Redis Key Namespacing Architecture

To prevent key collision across environments, modules, and data lifecycles, all Redis keys strictly adhere to a standardized hierarchical naming convention:

$$\text{Format: } \texttt{ayu:\{environment\}:\{domain\}:\{entity\}:\{id\}:\{attribute\}}$$

```
ayu:
├── prod:
│   ├── sess:                          <-- User & Device Authentication Sessions
│   │   ├── usr:{userId}:{sessionId}   <-- Active session metadata (TTL: 7d)
│   │   └── bl:{jti}                   <-- Blacklisted access token JTI (TTL: 15m)
│   │
│   ├── cache:                         <-- Query Cache Layer
│   │   ├── cat:tree                   <-- 8-Category Taxonomy hierarchy JSON (TTL: 24h)
│   │   ├── prod:slug:{slug}           <-- PDP Pre-rendered metadata & botanical specs (TTL: 1h)
│   │   └── reg:fees:matrix            <-- Statutory fee calculation tables (TTL: 24h)
│   │
│   ├── lock:                          <-- Distributed Redlock Synchronization
│   │   ├── inv:sku:{skuId}            <-- Atomic stock reservation lock (TTL: 10s)
│   │   └── order:checkout:{cartId}    <-- Idempotency lock for payment capture (TTL: 30s)
│   │
│   ├── res:                           <-- Ephemeral Reservations
│   │   └── cart:{cartId}:sku:{skuId}  <-- 15-Minute Shopping Cart Stock Hold (TTL: 900s)
│   │
│   ├── rl:                            <-- Rate Limiting Counters (Sliding Window)
│   │   ├── ip:{ipAddress}:auth        <-- Login attempt limiter (Max 5/15m)
│   │   └── otp:phone:{e164}           <-- SMS dispatch limiter (Max 3/10m)
│   │
│   └── queue:                         <-- BullMQ Background Job Channels
│       ├── doc-ocr                    <-- Form 25D OCR Processing Queue
│       ├── notifications              <-- SMS & Email dispatch queue
│       └── audit-sink                 <-- High-throughput security log ingestion
```

---

## 4. Distributed Inventory Locking & 15-Minute Cart Reservation Engine

In high-demand scenarios (e.g. flash sales of verified GMP formulations), race conditions can cause overselling. The platform employs **Redis Redlock** and atomic Lua scripts to manage inventory allocation:

```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Vaidya / Customer
    participant Cart as CartService
    participant Redis as Redis Cluster
    participant DB as PostgreSQL (Inventory Table)

    Buyer->>Cart: POST /cart/items { skuId, quantity: 5 }
    Cart->>Redis: SET ayu:lock:inv:sku:SKU_01 NX PX 5000 (Acquire Mutex)
    alt Mutex Acquired
        Cart->>DB: Query available unreserved stock
        alt Stock Available (e.g. 20 available >= 5 requested)
            Cart->>Redis: SET ayu:res:cart:CART_99:sku:SKU_01 5 EX 900 (15m Hold)
            Cart->>Redis: INCRBY ayu:inv:sku:SKU_01:reserved 5
            Cart->>Redis: EVAL lua_release_lock (Release Mutex)
            Cart-->>Buyer: 200 OK: Item Added. 15-Minute Countdown Started.
        else Stock Insufficient
            Cart->>Redis: EVAL lua_release_lock
            Cart-->>Buyer: 409 Conflict: Insufficient stock available.
        end
    else Mutex Busy
        Cart-->>Buyer: 429 Too Many Requests: Inventory updating, retry in 500ms.
    end
```

### 4.1 Atomic Stock Release via Redis Lua Script:
When the 15-minute reservation timer expires or the buyer removes an item, the reservation is released atomically without race conditions:

```lua
-- scripts/release_reservation.lua
local cartResKey = KEYS[1]
local reservedCounterKey = KEYS[2]
local qty = redis.call('GET', cartResKey)

if qty then
    redis.call('DECRBY', reservedCounterKey, qty)
    redis.call('DEL', cartResKey)
    return 1
else
    return 0
end
```

---

## 5. Event-Driven Cache Invalidation Strategy

To prevent serving stale pricing, modified botanical descriptions, or outdated regulatory fees while avoiding aggressive polling, the platform employs **Event-Driven Cache Tag Invalidation**:

```mermaid
graph TD
    MfrAction["Seller Updates Formulation / Batch Price"] --> Controller["ProductsController.update()"]
    Controller --> Service["ProductsService.update()"]
    Service --> DB["PostgreSQL: UPDATE products SET price = $1..."]
    Service --> EventBus["EventEmitter2: emit('product.updated', { productId, slug, categorySlug })"]

    EventBus --> CacheListener["CacheInvalidationListener"]
    CacheListener --> DelProd["Redis: DEL ayu:prod:cache:prod:slug:{slug}"]
    CacheListener --> DelCat["Redis: DEL ayu:prod:cache:cat:{categorySlug}"]
    CacheListener --> InvalidateCDN["Cloudflare / CDN Edge Tag Purge: 'product-{productId}'"]
```

### 5.1 Invalidation Policy:
* **Write-Through Invalidation:** Caches are invalidated immediately upon successful database write (`post-commit` via transactional events).
* **No Cache Write on Mutation:** The database mutation does NOT populate the new value in Redis directly; rather, it purges the old key, allowing the subsequent read request to lazily populate the fresh record from the database. This guarantees immunity to out-of-order write inconsistencies.

---

## 6. Read-Replica Readiness & Query Routing Blueprint

As the AyurSetu catalog expands to thousands of Ayurvedic formulations and hundreds of thousands of daily consumer visits, read queries are offloaded from the primary write node using Prisma Client Extensions:

```typescript
// apps/api/src/database/prisma.extension.ts
import { PrismaClient } from '@prisma/client';

export const createPrismaClientWithReplicas = (primaryUrl: string, replicaUrl: string) => {
  const primaryClient = new PrismaClient({ datasources: { db: { url: primaryUrl } } });
  const replicaClient = new PrismaClient({ datasources: { db: { url: replicaUrl } } });

  return primaryClient.$extends({
    query: {
      $allModels: {
        async findMany({ args, query, model }) {
          // Route findMany read queries to Read Replica
          return (replicaClient as any)[model].findMany(args);
        },
        async findFirst({ args, query, model }) {
          return (replicaClient as any)[model].findFirst(args);
        },
        async findUnique({ args, query, model }) {
          return (replicaClient as any)[model].findUnique(args);
        },
      },
    },
  });
};
```

---

## 7. Summary of Architectural Compliance

This blueprint satisfies all specifications of Task `AYU-ARCH-009`:
1. Connection pooling with PgBouncer, shared-schema multi-tenancy, and PostgreSQL trigram full-text indices.
2. Standardized Redis key namespacing with strict hierarchical taxonomy.
3. Distributed Redlock inventory concurrency control and 15-minute cart reservation mechanics.
4. Event-driven cache tag invalidation using `EventEmitter2` and post-commit hooks.
5. Read-replica query routing architecture for linear catalog read scalability.

