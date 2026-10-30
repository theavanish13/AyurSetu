# AyurSetu Architecture – Edge Cases, Exception Handling & Recovery Journeys

**Document ID:** `AYU-JRN-008`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Exception Architecture Overview

A production-grade regulatory and commerce platform must be resilient against real-world failures: asynchronous payment dropped webhooks, concurrent inventory depletion, statutory license lapses, consultant personnel turnover, and document rejection loops.

```mermaid
flowchart TD
    Exceptions[Platform Exception Handlers] --> PayFail[1. Payment Webhook Drop & Reconciliation]
    Exceptions --> InvRace[2. High-Concurrency Stock Race Conditions]
    Exceptions --> LicLapse[3. Mid-Flight License Expiration]
    Exceptions --> ConsChurn[4. Consultant Emergency Reassignment]
    Exceptions --> DocLoop[5. Deficient Document Resubmission Loop]
```

---

## 2. Payment Failure & Dropped Webhook Reconciliation

### 2.1 The Problem
A customer completes payment on Razorpay modal; browser crashes or network drops before the redirect returns to the app. Meanwhile, Razorpay webhook delivery to `/api/v1/webhooks/razorpay` experiences transient network latency or timeout.

### 2.2 Production Recovery Flow
```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Consumer
    participant Gateway as Razorpay Gateway
    participant Cron as Reconciliation Cron (BullMQ)
    participant OrderAPI as Order API
    participant DB as PostgreSQL Database

    Buyer->>Gateway: Debits ₹1,498 via UPI
    Note over Buyer,Gateway: Network drop: Browser never calls /verify-payment
    Note over Gateway,OrderAPI: Webhook delayed or 503 transient drop
    
    Cron->>DB: Query orders where status = PENDING_PAYMENT and age > 15m
    loop Every 10 Minutes
        Cron->>Gateway: GET /v1/orders/:razorpay_order_id/payments
        alt Gateway reports "captured"
            Cron->>OrderAPI: Trigger Internal Payment Sync
            OrderAPI->>DB: Update order = PAID, release stock lock into permanent deduction
            OrderAPI->>Buyer: Dispatch SMS: "Payment confirmed! Order AS-ORD-0129 is being packed."
        else Gateway reports "failed" or "expired"
            Cron->>DB: Update order = CANCELLED, release Redis stock lock
        end
    end
```

---

## 3. High-Concurrency Inventory Reservation & Race Condition Prevention

### 3.1 The Problem
During festival promotions or bulk wholesale launches, multiple buyers attempt to checkout the last 10 units of *Chyawanprash Awaleha* simultaneously.

### 3.2 Recovery & Protection Mechanism
* **Distributed Locking (Redis Redlock):**
  ```typescript
  const lockKey = `lock:inventory:${productId}`;
  const lock = await redisRedlock.acquire([lockKey], 5000); // 5 second lock
  try {
    const available = await prisma.product.findUnique({ where: { id: productId } });
    if (available.stock < requestedQty) {
      throw new ConflictException('Insufficient stock available');
    }
    await prisma.product.update({
      where: { id: productId },
      data: { stock: { decrement: requestedQty } }
    });
  } finally {
    await lock.release();
  }
  ```
* **Database Constraint:** In addition to Redis, PostgreSQL table constraint enforces:
  ```sql
  ALTER TABLE products ADD CONSTRAINT stock_non_negative CHECK (stock >= 0);
  ```

---

## 4. Statutory Licence Expiration During Active Marketplace Listings

### 4.1 The Problem
A manufacturer's State ASU manufacturing licence expires while 45 active SKUs are indexed on the public marketplace.

### 4.2 Automated Remediation Lifecycle
* **T-30 Days:** System scans license expiry dates daily via cron. Generates High-Priority Dashboard alert and email: *"Your ASU License Form 25D expires in 30 days. Please upload renewal application or renewed certificate."*
* **T-15 Days:** SMS alert sent to registered authorized signatory.
* **T-0 Days (Day of Expiry):**
  * If no renewal acknowledgement receipt or renewed license is approved by Admin:
    1. System automatically sets `organization.verifiedLevel = 2` (drops Level 3 verified status).
    2. Revokes public **Verified Seller Badge**.
    3. Flips all associated marketplace products from `ACTIVE` to `SUSPENDED_LICENSE_EXPIRED`.
    4. Delists products from public search and category listings immediately.
  * In-flight orders placed *before* the expiration date continue to fulfillment under standard SLA.

---

## 5. Regulatory Consultant Emergency Reassignment Handshake

### 5.1 The Problem
Consultant *R. Menon* handling 18 active manufacturing licence cases goes on emergency leave or departs.

### 5.2 Handshake & Reassignment Protocol
1. Operations Head accesses Admin Case Management Console.
2. Selects Consultant -> Clicks "Bulk Reassign Cases".
3. System compiles an automated transfer dossier for each case:
   * Current stage (e.g. Stage 7: Client Dossier Preparation).
   * Exact list of approved vs missing documents.
   * Full chronological messaging and client communication history.
   * Next statutory deadline / SLA timer countdown.
4. Target consultant (e.g. *Dr. Sharma*) accepts assignment with one-click acknowledgment.
5. Client receives automated transparency alert: *"Your dedicated regulatory advisor for Case AS-REG-2026-0312 is now Dr. A. Sharma. No action required on your part."*

---

## 6. Deficient Document Resubmission Loop & Stale Application Purge

### 6.1 The Problem
A client receives a deficiency notice for a blurry or unnotarized facility lease agreement, but neglects to respond, leaving the case dangling indefinitely.

### 6.2 SLA Escalation Matrix
* **Day 0:** Deficiency memo issued by consultant/officer. Case status moves to `DEFICIENT_DOCUMENTS`.
* **Day 7:** Automated gentle reminder via WhatsApp and email.
* **Day 14:** Urgent reminder: *"7 days remaining to submit missing documents before case freeze."*
* **Day 21:** Case moves to `FROZEN_PENDING_CLIENT`. SLA timer pauses to protect platform performance metrics.
* **Day 60:** Case automatically archived as `CLOSED_ABANDONED`. Client can unarchive upon paying a reactivation fee.
