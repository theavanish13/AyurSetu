# AyurSetu Non-Functional Requirements – Performance, Scalability & Availability

**Document ID:** `AYU-NFR-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Latency & Response Time Targets

All API endpoints in `apps/api` must satisfy the following latency thresholds under standard operational load:

| Category | Percentile (p50) | Percentile (p95) | Maximum SLA (p99) | Verification Method |
|---|---|---|---|---|
| **Simple Reads (by ID / UUID)** | < 30ms | < 80ms | < 150ms | Autocannon / K6 Benchmark |
| **Catalog Search & Filtering** | < 60ms | < 150ms | < 250ms | Autocannon / K6 Benchmark |
| **Complex Aggregations (Dashboard)** | < 100ms | < 250ms | < 450ms | Autocannon / K6 Benchmark |
| **Transactional Mutations (Orders/Quotes)** | < 80ms | < 200ms | < 400ms | Autocannon / K6 Benchmark |
| **File Upload URL Generation** | < 40ms | < 100ms | < 200ms | Autocannon / K6 Benchmark |

---

## 2. Frontend Core Web Vitals

Both `apps/web` and `apps/admin` must satisfy Google's strict Core Web Vitals thresholds:

* **Largest Contentful Paint (LCP):** < 1.2 seconds on desktop; < 1.8 seconds on 4G mobile devices.
* **First Input Delay (FID) / Interaction to Next Paint (INP):** < 100 milliseconds.
* **Cumulative Layout Shift (CLS):** < 0.05.
* **First Contentful Paint (FCP):** < 0.8 seconds.
* **Time to Interactive (TTI):** < 2.0 seconds.

---

## 3. Database Performance & Indexing Criteria

* **Query Execution Limits:** Standard indexed lookups must execute within **< 20ms** inside PostgreSQL.
* **Connection Pooling:** PostgreSQL connection pool configured via Prisma and PgBouncer to support up to **200 concurrent server connections**.
* **Query Optimization:** Zero unindexed full-table scans permitted on production tables exceeding 1,000 records.

---

## 4. Availability & Resilience SLAs

* **High Availability SLA:** **99.9% Uptime** (excluding scheduled off-peak maintenance windows).
* **Mean Time to Recovery (MTTR):** < 30 minutes in the event of an unplanned service interruption.
* **Concurrent Throughput:** Minimum support for **500 concurrent active users** and **50 simultaneous checkout transactions per second** without error degradation.
