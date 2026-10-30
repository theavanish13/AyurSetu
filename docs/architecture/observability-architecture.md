# AyurSetu Architecture – Observability, Telemetry & Audit Blueprint

**Document ID:** `AYU-ARCH-OBS-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-012`  
**Standard:** OpenTelemetry v1.30 / Prometheus Metrics / NIST SP 800-92 Log Management / DPDPA 2023  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (Audit Trail & Verification Logs)  

---

## 1. Executive Summary & Observability Scope

AyurSetu operates as an enterprise-grade regulatory consultancy and pharmaceutical e-commerce platform handling legally binding statutory submissions under India's Drugs and Cosmetics Act. Observability is not merely an operational convenience—it is a **statutory compliance mandate**.

The observability architecture provides:
1. **End-to-End Distributed Tracing (OpenTelemetry):** Tracking transactions across Next.js SSR, NestJS controllers, Prisma database queries, Redis distributed locks, and BullMQ worker execution.
2. **Standardized Prometheus Metrics (`/metrics`):** Exporting real-time SLIs/SLOs covering request latencies, active database connection pool pressure, queue depths, and 15m cart reservation lock density.
3. **Structured JSON Logging with PII Masking:** High-throughput Winston logging enriched with correlation IDs, masking Aadhaar, phone numbers, and payment tokens.
4. **Tamper-Evident Forensic Audit Trail:** Cryptographically hash-chained audit records guaranteeing that no party—including database administrators—can alter or repudiate historical compliance verification decisions.

---

## 2. Distributed Tracing & OpenTelemetry Pipeline

```mermaid
graph TD
    Browser["Next.js Web / Admin Client<br/>(Traceparent Header: W3C Standard)"] --> APIGateway["NestJS API Gateway (Express Engine)"]
    
    subgraph OTelTracing["OpenTelemetry Auto-Instrumentation"]
        HTTPTrace["HTTP Request Span (TraceId, SpanId)"]
        PrismaTrace["@prisma/instrumentation (SQL Query Span)"]
        RedisTrace["@opentelemetry/instrumentation-ioredis (Lock / Cache Span)"]
        QueueTrace["BullMQ Trace Context Propagation (Background Job Span)"]
    end

    subgraph OTelCollector["OpenTelemetry Collector & Storage"]
        Collector["OTel Collector Daemon (gRPC: 4317 / HTTP: 4318)"]
        Jaeger["Jaeger Tracing / AWS X-Ray"]
        Prometheus["Prometheus Time-Series DB (/metrics)"]
        Loki["Grafana Loki / OpenSearch (Structured Logs)"]
    end

    APIGateway --> HTTPTrace
    HTTPTrace --> PrismaTrace
    HTTPTrace --> RedisTrace
    HTTPTrace --> QueueTrace

    HTTPTrace & PrismaTrace & RedisTrace & QueueTrace --> Collector
    Collector --> Jaeger
    Collector --> Prometheus
    Collector --> Loki
```

### 2.1 W3C Trace Context Propagation:
All micro-transactions carry the standardized `traceparent` header across asynchronous boundaries:
$$\texttt{traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01}$$
When a background job is enqueued in BullMQ during a regulatory submission, the `traceparent` is stored in the job metadata, enabling a single unbroken trace visualization spanning the user's initial Form 25D upload through the asynchronous OCR worker and statutory audit log dispatch.

---

## 3. Structured JSON Logging & Automated PII Masking

To ensure adherence to the **Digital Personal Data Protection Act (DPDPA 2023)** and OWASP Top 10 API Security guidelines, logs undergo automated token and personal data redaction prior to serialization:

```mermaid
flowchart LR
    RawLog["Raw Log Event { email, phone, pan, password, body }"] --> Masker["PII Redaction Format Filter"]
    Masker --> Formatter["JSON Log Serializer (Winston)"]
    Formatter --> Sink["Stdout / Centralized Log Collector"]
```

### 3.1 Masking Rules Matrix:

| Sensitive Field | Match Pattern | Redaction Replacement |
| :--- | :--- | :--- |
| **Passwords / API Keys** | `password`, `secret`, `apiKey`, `token` | `[REDACTED]` |
| **Aadhaar Numbers** | `\b[2-9]{1}[0-9]{3}\s?[0-9]{4}\s?[0-9]{4}\b` | `XXXX-XXXX-1234` (Mask first 8 digits) |
| **PAN Numbers** | `\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b` | `ABCDE****F` |
| **Phone Numbers** | `\b(\+91[\-\s]?)?[6789]\d{9}\b` | `+91-XXXXX-98765` |
| **Payment Card Numbers** | `\b(?:\d{4}[ -]?){3}\d{4}\b` | `****-****-****-1234` |

---

## 4. Prometheus Metrics Exporter & Operational SLIs/SLOs

The backend exposes a scrapable `/metrics` endpoint powered by `prom-client`:

```typescript
// apps/api/src/common/metrics/metrics.service.ts
import { Injectable } from '@nestjs/common';
import { Counter, Histogram, Gauge, Registry } from 'prom-client';

@Injectable()
export class MetricsService {
  public readonly registry = new Registry();

  // 1. HTTP Latency Histogram (SLI: 95% of catalogue queries < 200ms)
  public readonly httpRequestDuration = new Histogram({
    name: 'ayursetu_http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.05, 0.1, 0.2, 0.5, 1.0, 2.5, 5.0],
    registers: [this.registry],
  });

  // 2. Active 15-Minute Cart Reservations Gauge
  public readonly activeCartReservations = new Gauge({
    name: 'ayursetu_active_cart_reservations_total',
    help: 'Total number of active 15-minute inventory stock reservations held in Redis',
    registers: [this.registry],
  });

  // 3. Database Connection Pool Pressure
  public readonly dbConnectionsActive = new Gauge({
    name: 'ayursetu_postgres_active_connections',
    help: 'Number of active PostgreSQL client connections via PgBouncer',
    registers: [this.registry],
  });

  // 4. BullMQ Queue Depth by Queue Name
  public readonly queueWaitingJobs = new Gauge({
    name: 'ayursetu_queue_waiting_jobs_total',
    help: 'Count of pending jobs waiting in background queues',
    labelNames: ['queue_name'],
    registers: [this.registry],
  });
}
```

---

## 5. Tamper-Evident Forensic Audit Trail Architecture

For all high-stakes regulatory decisions (Form 25D verification, Level 1–4 product moderation, and consultant assignment), AyurSetu enforces **Cryptographic Hash Chaining** (similar to a local blockchain ledger) to detect any database tampering:

```mermaid
graph LR
    subgraph AuditBlockChain["Tamper-Evident Hash-Chained Audit Ledger"]
        LogN1["Audit Log N-1<br/>Hash: 0x9a8f..."]
        LogN["Audit Log N<br/>- Actor: compliance_officer_4<br/>- Action: FORM_25D_APPROVED<br/>- PrevHash: 0x9a8f...<br/>- CurrentHash: SHA256(Record + PrevHash)"]
        LogNPlus1["Audit Log N+1<br/>- Actor: senior_consultant_2<br/>- Action: STAGE_TRANSITION<br/>- PrevHash: Hash(LogN)"]
    end

    LogN1 --> LogN
    LogN --> LogNPlus1
```

### 5.1 Audit Record Data Schema:
```typescript
export interface ForensicAuditRecord {
  id: string; // UUIDv4
  timestamp: string; // ISO 8601 with millisecond precision
  actorId: string; // User ID performing the action
  actorRole: string; // Role at time of action (e.g. COMPLIANCE_OFFICER)
  organizationId?: string; // Tenant context
  action: string; // e.g. VERIFY_FORM_25D, AWARD_LEVEL_3, REJECT_FORMULATION
  resourceType: string; // e.g. ORGANIZATION, PRODUCT, REGULATORY_CASE
  resourceId: string; // Target entity ID
  ipAddress: string; // Originating client IPv4/IPv6
  userAgent: string; // Browser User-Agent
  diff: {
    before: Record<string, unknown>;
    after: Record<string, unknown>;
  };
  previousHash: string; // SHA-256 of the prior audit record
  currentHash: string; // SHA-256(canonicalJson(thisRecord) + previousHash)
}
```

---

## 6. Incident Alerting Thresholds & Runbooks

Automated Prometheus Alertmanager rules trigger instant escalation to Slack and PagerDuty:

```mermaid
flowchart TD
    MetricCheck["Prometheus Scraping Engine (Every 15s)"] --> AlertRules{"Evaluate Alert Rules"}
    
    AlertRules -- Error Rate > 2% for 5m --> AlertSev1["SEV-1 Critical Alert:<br/>High API Error Surge -> PagerDuty On-Call"]
    AlertRules -- Case SLA Remaining < 48h --> AlertSLA["SEV-2 Regulatory Alert:<br/>Statutory SLA Breach Imminent -> Compliance Lead Slack"]
    AlertRules -- Redis Pool Exhaustion > 90% --> AlertInfra["SEV-1 Infra Alert:<br/>Redis Lock Starvation -> DevOps Slack"]
    AlertRules -- Failed Auth > 20/min --> AlertSec["SEV-2 Security Alert:<br/>Brute Force Surge Detected -> Security Officer"]
```

### 6.1 Alert Threshold Reference:

| Incident Name | Condition | Severity | Automated Action |
| :--- | :--- | :---: | :--- |
| **Statutory SLA Breach** | Case in `TECHNICAL_REVIEW` > 13 days (SLA: 15d) | `SEV-2` | Notifies Regulatory Lead; auto-escalates case in Admin Desk. |
| **Unrenewed License Lapsed** | Form 25D expiry date < `NOW()` and org verified | `SEV-2` | Instantly un-verifies organization and hides public listings. |
| **Payment Webhook Drop Rate** | Razorpay failed webhook count > 5 in 10 minutes | `SEV-1` | Triggers BullMQ payment reconciliation sweep. |
| **API Latency Degradation** | `http_request_duration_seconds{quantile="0.95"}` > 1.5s | `SEV-2` | Scales NestJS API pod replica count in Kubernetes. |

---

## 7. Summary of Architectural Compliance

This blueprint satisfies all specifications of Task `AYU-ARCH-012`:
1. Winston structured JSON logging with strict PII masking (Aadhaar, PAN, phone).
2. End-to-end W3C OpenTelemetry distributed tracing across HTTP, Prisma, Redis, and BullMQ.
3. Prometheus metrics exporter capturing request latency, connection pool pressure, and queue depth.
4. Tamper-evident forensic audit ledger utilizing SHA-256 cryptographic hash chaining.
5. Production incident alert rules and runbooks for regulatory SLAs and security anomalies.

