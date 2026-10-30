# AyurSetu Architecture – Credential Verification & Moderation Journeys

**Document ID:** `AYU-JRN-003`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Review desk, Status chips, Badging)

---

## 1. Verification Desk Workflow

The administrative verification desk processes onboarding submissions from manufacturers and distributors:

```mermaid
sequenceDiagram
    autonumber
    actor Officer as Verification Officer
    participant Desk as Admin Console (apps/admin)
    participant API as Admin API (apps/api)
    participant Vault as Document Vault
    participant DB as PostgreSQL Database
    actor Seller as Seller / Manufacturer

    Officer->>Desk: Opens Verification Review Desk
    Desk->>API: GET /api/v1/admin/verifications?status=PENDING
    API-->>Desk: Returns sorted queue (ordered by submission date & SLA)
    Officer->>Desk: Selects Case AS-MFR-2026-0148
    Desk->>API: GET /api/v1/admin/verifications/AS-MFR-2026-0148
    API-->>Desk: Delivers metadata and pre-signed document preview URLs
    Officer->>Desk: Inspects Form 25D license & GMP certificates side-by-side
    alt Approved
        Officer->>Desk: Clicks "Approve & Grant Verified Badge"
        Desk->>API: PATCH /api/v1/admin/verifications/:id/approve
        API->>DB: Set org.status = VERIFIED, level = 3, badge = true
        API->>DB: Record immutable AuditLog entry
        API-->>Seller: Dispatches SMS & Email: "Your business is verified"
        Desk-->>Officer: Shows success confirmation
    else Rejected / Deficient
        Officer->>Desk: Selects Deficiencies (e.g. "License copy blurred", "GMP expired")
        Desk->>API: PATCH /api/v1/admin/verifications/:id/reject
        API->>DB: Set org.status = DEFICIENT, log remarks
        API-->>Seller: Dispatches deficiency memo with resubmission link
        Seller->>Vault: Uploads revised certificate (creates v2)
        Seller->>API: Resubmits verification case
        API->>DB: Moves status back to PENDING_REVIEW
    end
```

---

## 2. Public Badging Engine

* **Verified Seller Badge:** Displayed on all product cards, search listings, and store headers once Level 3 verification is approved.
* **Badging Rules:**
  * If a manufacturer's license expires without renewal proof within 30 days, the verified badge is automatically revoked, and products are de-listed from public search.
