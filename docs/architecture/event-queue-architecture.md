# AyurSetu Architecture – Event-Driven Architecture & Message Queues Blueprint

**Document ID:** `AYU-ARCH-QUEUE-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-010`  
**Standard:** Enterprise Asynchronous Job & Event Processing (BullMQ / Redis 7 / EventEmitter2 / NestJS)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (Statutory Alerts & Order Tracking)  

---

## 1. Executive Summary & Messaging Scope

The AyurSetu asynchronous execution layer is architected to decouple intensive background operations—such as PDF OCR extraction of Form 25D licenses, NABL certificate virus scanning, payment gateway reconciliation, multi-channel statutory alerts, and logistics tracking—from synchronous HTTP request/response lifecycles.

The system combines **In-Process Domain Events (`EventEmitter2`)** for fast, local decouple-patterns inside the NestJS modular monolith with **Distributed Message Queues (`BullMQ` over Redis 7)** for reliable, durable, and retriable background workers.

---

## 2. In-Process Events vs. Distributed Queue Topology

```mermaid
graph TD
    subgraph SynchronousAPI["Synchronous NestJS Request Pipeline"]
        OrderController["OrdersController.create()"]
        DocController["DocumentsController.upload()"]
    end

    subgraph InProcessBus["In-Process Event Bus (EventEmitter2)"]
        LocalEvents["emit('order.created', payload)<br/>emit('document.uploaded', payload)"]
    end

    subgraph DistributedQueues["BullMQ Queues (Redis 7 Cluster)"]
        QNotifications["ayu:queue:notifications<br/>(SMS, WhatsApp, Trans. Email)"]
        QDocuments["ayu:queue:doc-processing<br/>(OCR, PDF Watermarking, Virus Scan)"]
        QPayments["ayu:queue:payment-recon<br/>(Gateway Polling & Escrow Holds)"]
        QTracking["ayu:queue:order-tracking<br/>(5-Stage Courier Webhooks)"]
        QDLQ["ayu:queue:dlq-dead-letters<br/>(Quarantine for Unrecoverable Failures)"]
    end

    subgraph Workers["BullMQ Dedicated Worker Processors"]
        WNotifications["NotificationWorker"]
        WDocuments["DocumentProcessingWorker"]
        WPayments["PaymentReconciliationWorker"]
        WTracking["OrderTrackingWorker"]
    end

    OrderController --> LocalEvents
    DocController --> LocalEvents

    LocalEvents -->|Enqueues Job| QNotifications
    LocalEvents -->|Enqueues Job| QDocuments
    LocalEvents -->|Enqueues Job| QPayments
    LocalEvents -->|Enqueues Job| QTracking

    QNotifications --> WNotifications
    QDocuments --> WDocuments
    QPayments --> WPayments
    QTracking --> WTracking

    WDocuments -.->|Exhausted Retries| QDLQ
    WPayments -.->|Exhausted Retries| QDLQ
```

### 2.1 Queue Specifications & Concurrency:

| Queue Name | Concurrency | Priority Levels | Purpose & Statutory Requirement |
| :--- | :---: | :---: | :--- |
| **`ayu:queue:notifications`** | 10 | 1 (High: OTP), 2 (Medium: Case SLA), 3 (Low: Marketing) | Dispatches 6-digit OTPs, consultation booking links, and case stage updates. |
| **`ayu:queue:doc-processing`** | 4 | 1 (Urgent: Form 25D Verification), 2 (Product COA) | OCR parsing of Ayurvedic state licenses, license expiry date extraction, and ClamAV scanning. |
| **`ayu:queue:payment-recon`** | 5 | 1 (Escrow Capture), 2 (Scheduled Sweep) | Polling Razorpay API for dropped webhooks and auto-reconciliation of order payments. |
| **`ayu:queue:order-tracking`** | 10 | 2 (Standard Polling) | Synchronization of Delhivery/Shiprocket courier AWB statuses for 5-stage order tracker. |
| **`ayu:queue:dlq`** | 1 | N/A (Dead-letter audit) | Storage of poison messages for engineering review via Bull-Board. |

---

## 3. Retry Policies & Dead Letter Queue (DLQ) Architecture

Any asynchronous operation communicating with third-party gateways (SMS providers, payment aggregators, OCR vision models) is subject to transient network failures. BullMQ workers enforce exponential backoff retry policies:

```mermaid
flowchart TD
    JobStart["Worker Picks Up Job: ayu:queue:doc-processing"] --> Execute["Execute OCR Extraction"]
    Execute --> SuccessCheck{"Execution Successful?"}
    
    SuccessCheck -- Yes --> CompleteJob["Job Marked COMPLETED<br/>Emit document.processed event"]
    SuccessCheck -- No (Transient Error) --> AttemptCount{"Current Attempt < 5?"}

    AttemptCount -- Yes --> CalcBackoff["Compute Exponential Delay:<br/>delay = 2^(attempt) * 1000ms + jitter"]
    CalcBackoff --> ReEnqueue["Re-enqueue Job in BullMQ with Delay"]

    AttemptCount -- No (Exhausted) --> RouteDLQ["Move to Dead Letter Queue (ayu:queue:dlq)"]
    RouteDLQ --> AlertAdmins["Send Slack Alert to Compliance & DevOps Team"]
    RouteDLQ --> AuditLog["Log Statutory Incident in AuditModule"]
```

### 3.1 Job Queue Configuration Blueprint:
```typescript
// apps/api/src/modules/queues/queue.config.ts
import { QueueOptions, WorkerOptions } from 'bullmq';

export const defaultQueueOptions: QueueOptions = {
  connection: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  defaultJobOptions: {
    attempts: 5,
    backoff: {
      type: 'exponential',
      delay: 2000, // 2s, 4s, 8s, 16s, 32s
    },
    removeOnComplete: { count: 1000, age: 86400 }, // Keep last 1000 completed for 24h
    removeOnFail: false, // Never auto-remove failed jobs; preserve for DLQ inspection
  },
};
```

---

## 4. Statutory Cron Job Scheduling & Automations

Using NestJS `@nestjs/schedule` integrated with BullMQ repeatable jobs, the platform runs critical statutory audit sweeps:

```mermaid
graph TD
    subgraph Scheduler["NestJS Cron Scheduler (Single Master Pod)"]
        CronDaily["@Cron('0 6 * * *') - 06:00 AM IST Daily"]
        CronQuarterHour["@Cron('*/15 * * * *') - Every 15 Minutes"]
        CronMinute["@Cron('* * * * *') - Every Minute"]
    end

    subgraph StatutoryTasks["Automated Platform Sweeps"]
        LicenseCheck["1. Statutory License Expiry Auditor<br/>- Checks Form 25D & GMP validity<br/>- Dispatches Alerts at T-30, T-15, T-0 days<br/>- De-lists unrenewed products at T-0"]
        PaymentRecon["2. Dropped Webhook Reconciler<br/>- Scans Razorpay orders pending > 15m<br/>- Reconciles captured payments or cancels holds"]
        ReservationCleanup["3. Expired Cart Reservation Cleaner<br/>- Releases unpurchased stock holds > 15m<br/>- Restores available quantity to catalog"]
    end

    CronDaily --> LicenseCheck
    CronQuarterHour --> PaymentRecon
    CronMinute --> ReservationCleanup
```

### 4.1 Statutory License Monitor Specification (Rule 158B Compliance):
* **T-30 Days Alert:** Dispatches high-priority email and SMS to Manufacturer Admin warning: *"Your AYUSH Manufacturing License Form 25D expires in 30 days. Upload renewal draft to prevent catalog suspension."*
* **T-15 Days Alert:** Creates an urgent task in the Admin Split-Screen Verification Desk.
* **T-0 Days (Expiry):** Automatically transitions organization verification status from `VERIFIED` to `EXPIRED`. All listed products under this organization are temporarily hidden from the public marketplace until a renewal certificate is verified.

---

## 5. Job Idempotency & Deduplication Engine

To prevent duplicate job execution (such as sending duplicate SMS OTPs or charging escrow twice), BullMQ workers enforce deterministic job identifiers:

$$\text{JobID} = \text{SHA-256}(\texttt{\{queueName\}:\{entityId\}:\{action\}:\{idempotencyKey\}})$$

```typescript
// apps/api/src/modules/queues/queue.service.ts
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { createHash } from 'crypto';

@Injectable()
export class QueueService {
  constructor(private notificationQueue: Queue) {}

  async dispatchStatutoryAlert(orgId: string, alertType: string, dateStr: string) {
    // Deterministic deduplication key: Only ONE alert of this type per org per day
    const jobId = createHash('sha256')
      .update(`alert:${orgId}:${alertType}:${dateStr}`)
      .digest('hex');

    await this.notificationQueue.add(
      'send-license-alert',
      { orgId, alertType, dateStr },
      { jobId }, // BullMQ rejects duplicate jobId if already queued or active
    );
  }
}
```

---

## 6. Bull-Board Administrative Dashboard Integration

To provide full operational visibility into background queues without requiring direct Redis CLI access, **Bull-Board** is integrated into `apps/api`:

```mermaid
graph TD
    Admin["Super Administrator / DevOps"] --> AdminConsole["Admin Browser (/admin/queues)"]
    AdminConsole --> RouteGuard["AdminAuthGuard & RequirePlatformRoles(SUPER_ADMIN)"]
    RouteGuard --> BullBoardUI["Bull-Board Enterprise UI Dashboard"]
    
    BullBoardUI --> QueueInspect["Inspect Waiting, Active, Completed, Failed Jobs"]
    BullBoardUI --> DLQAction["Retry Poison Job / Delete Stale Job / Flush Dead Letters"]
```

### 6.1 Security & Mounting Specification:
* **Mount Path:** `/api/v1/admin/queues`
* **Access Control:** Restricted strictly to users holding the `SUPER_ADMIN` role.
* **Audit Logging:** Any administrative retry or job deletion performed inside Bull-Board logs an audit record in `AuditModule` with the administrator's ID and action payload.

---

## 7. Summary of Architectural Compliance

This blueprint satisfies all specifications of Task `AYU-ARCH-010`:
1. 5-channel BullMQ queue topology covering notifications, document processing, payments, order tracking, and DLQ.
2. Exponential backoff retry policies and automated dead-letter routing.
3. Statutory cron scheduling for T-30/T-15/T-0 license expiry monitoring and 15m cart reservation releases.
4. Deterministic SHA-256 job deduplication preventing double execution.
5. Role-gated Bull-Board dashboard mounting for live operations monitoring.

