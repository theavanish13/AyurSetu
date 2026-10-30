# AyurSetu Architecture – Admin Governance, Moderation & Operations Journeys

**Document ID:** `AYU-JRN-007`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Review Desk, Audit Logs, Case Assignment, Status Chips)

---

## 1. Governance Architecture Overview

The AyurSetu Admin Console (`apps/admin`) provides statutory officers, regulatory heads, compliance managers, and operations staff with the operational controls required to maintain institutional trust and legal compliance across both the marketplace and consultancy domains.

```mermaid
flowchart TD
    Admin[Admin Console] --> MfrVerif[1. Seller Verification Desk<br/>Level 1 to 4 Validation]
    Admin --> ProdMod[2. Product Moderation Desk<br/>Schedule E1 / Drugs & Magic Remedies Scan]
    Admin --> RegOversight[3. Regulatory Case Oversight<br/>Workload Balancing / SLA Alerts]
    Admin --> FinSettlement[4. Financial Settlements<br/>Seller Payouts / GST Invoicing / Commissions]
    Admin --> AuditLogs[5. Immutable Audit Log Explorer<br/>Forensic Tracking of All State Changes]
```

---

## 2. Seller Verification Desk Workflow (Level 1 to 4)

Administrators inspect incoming seller onboarding dossiers through a structured split-screen verification interface:

1. **Entity Verification (Level 2):**
   * Real-time automated cross-check of PAN against NSDL / Income Tax records.
   * GSTIN status check against GST Portal API to ensure "Active" taxpayer status under appropriate business constitution.
2. **Facility & Statutory Licence Audit (Level 3):**
   * Side-by-side inspection of Form 25D manufacturing licence or Form 25E loan licence.
   * Cross-verification of premises address with physical factory registration.
   * Verification of Schedule T GMP Certificate authenticity, validity dates, and issuing authority seal.
   * *Outcome:* Approval grants the coveted **Verified Manufacturer Badge** (`verifiedSeller: true`) across the public marketplace.
3. **Product Formulation Review (Level 4):**
   * Individual product-level clearance before live catalogue indexing.

---

## 3. Product Moderation Desk & Statutory Compliance Checks

Every SKU submitted by a seller enters the administrative moderation queue:

```mermaid
sequenceDiagram
    autonumber
    actor Officer as Compliance Officer
    participant AdminApp as Admin Console (apps/admin)
    participant API as Admin API (apps/api)
    participant Engine as Compliance Rules Engine
    participant DB as PostgreSQL Database

    API->>Engine: Automated Pre-Scan of Submitted Product SKU
    Engine->>Engine: Check Ingredients against Schedule E1 Poison List
    Engine->>Engine: Check Label Text against Drugs & Magic Remedies Keywords
    Engine-->>AdminApp: Highlights Flagged Items (e.g. "Contains Shuddha Vatsanabha", "Claims arthritis cure")
    Officer->>AdminApp: Reviews Pre-Scan Findings & Uploaded Packaging Artwork
    alt Compliance Approved
        Officer->>AdminApp: Approves Product
        AdminApp->>API: PATCH /api/v1/admin/products/:id/moderate { status: "APPROVED" }
        API->>DB: Set product.status = ACTIVE, indexedInSearch = true
        API->>DB: Record Audit Log Entry
    else Statutory Violation Found
        Officer->>AdminApp: Flags Violation ("Disease cure claims violate Sec 33ED")
        AdminApp->>API: PATCH /api/v1/admin/products/:id/moderate { status: "REJECTED", reason: "..." }
        API->>DB: Set product.status = REJECTED, notify seller with rectification advice
    end
```

---

## 4. Regulatory Case Management & Consultant Assignment

The Regulatory Operations Head manages client cases across the 10 lifecycle stages:

* **Automated Assignment:** When a client completes the fee estimator and questionnaire, cases are routed based on consultant specialization (e.g. *R. Menon* for Kerala SLA Form 24D/25D; *Dr. Sharma* for Export GMP / WHO-COPP).
* **Workload Balancing:** Limits each consultant to a maximum of 25 active concurrent cases to prevent SLA breaches.
* **SLA Escalation Monitors:**
  * Automated alert triggered if Document Audit exceeds 48 hours.
  * Automated escalation to Operations Head if Government Query remains unaddressed at T-7 days before statutory response deadline.

---

## 5. Financial Settlements & Payout Lifecycle

The platform manages marketplace escrow and merchant settlements:

* **Settlement Cycle:** Payouts are computed on a standard **T+3 business days** following confirmed product delivery (`STAGE_5_DELIVERED`), allowing for customer return windows.
* **Fee Structure:**
  * Platform Commission (e.g. 8% on B2C retail; 3.5% on B2B wholesale transactions).
  * Applicable GST (18% on platform commission service).
  * Payment gateway fee deduction (2% + GST).
* **Automated Payout Run:** Generates automated NEFT/IMPS payout instructions via bank API integration and produces compliant GST Input Tax Credit (ITC) invoices for sellers.

---

## 6. Immutable Platform Audit Logging

Every critical administrative and privileged operation is recorded in the immutable `audit_logs` table:

```json
{
  "id": "aud_01jb8f6k7m4v9q2x5z8a1c3e7g",
  "actorId": "usr_admin_0912",
  "actorRole": "COMPLIANCE_OFFICER",
  "actorIp": "49.207.198.42",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)...",
  "action": "PRODUCT_MODERATION_APPROVE",
  "targetResource": "product",
  "targetResourceId": "prd_ashwa_satva_500",
  "previousState": {
    "status": "PENDING_MODERATION",
    "verifiedLevel": 2
  },
  "newState": {
    "status": "ACTIVE",
    "verifiedLevel": 4,
    "moderatedAt": "2026-10-30T17:30:00Z"
  },
  "justification": "Schedule T GMP verified; lab test COA heavy metals clean; label complies with Rule 161.",
  "timestamp": "2026-10-30T17:30:00.145Z"
}
```
