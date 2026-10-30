# AyurSetu PRD – Admin & Operations Governance Domain

**Document ID:** `AYU-PRD-004`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Review desks, Case timeline, Verification badges)

---

## 1. Domain Overview

The **Admin & Operations Governance Domain** equips internal AyurSetu administrators, verification officers, product moderators, regulatory admins, and support agents with back-office desks to oversee platform integrity, resolve disputes, approve credentials, and ensure regulatory compliance.

---

## 2. Core Administrative Desks & Modules

```
+-------------------------------------------------------------------------------+
|                        AYURSETU ADMIN OPERATIONS SUITE                        |
+-------------------------------------------------------------------------------+
|                                                                               |
|  [ Executive Analytics ]     [ Verification Desk ]     [ Product Moderation ] |
|  * GMV & Revenue             * Manufacturer Licenses   * Label Claims Scan    |
|  * Active Tenant Counts      * Distributor Vetting     * Schedule E1 Poison   |
|  * Case Resolution Rates     * Verified Badging        * Category Approval    |
|                                                                               |
|  [ Regulatory Oversight ]    [ Commercial Desk ]       [ Platform Governance ]|
|  * Case Allocation Roster    * Order Fulfillment       * CMS & Knowledge Hub  |
|  * Consultant Caseloads      * Transaction Ledger      * Support Helpdesk     |
|  * Quotation Governance      * Dispute & Refunds       * Immutable Audit Logs |
|                                                                               |
+-------------------------------------------------------------------------------+
```

### 2.1 Manufacturer & Distributor Verification Desk
* **Queue Management:** Displays pending onboarding submissions ordered by SLA submission date.
* **Inspection Interface:** Side-by-side inspection of business credentials (PAN, GSTIN), state manufacturing license number, validity date, and GMP certificates.
* **Action Gating:**
  * **Approve:** Updates organization status to `VERIFIED` and assigns the public **"Verified Seller"** badge.
  * **Reject / Deficient:** Mandates a structured deficiency reason with field-level notes, returning the case to the applicant for resubmission.

### 2.2 Product Moderation Desk
* **Pre-Listing Screening:** All new products and variant updates enter a `PENDING_MODERATION` queue.
* **Schedule E1 Poisonous Substance Check:** Automated flag identifying raw botanical ingredients listed in Schedule E1 of Drugs and Cosmetics Rules (e.g., *Aconitum ferox* / Vatsanabha, *Cannabis sativa* / Bhang, *Strychnos nux-vomica* / Kuchla). Requires mandatory caution labels before approval.
* **Label Claims Review:** Verifies that pack label artwork matches product description without unauthorized disease-curing claims.
* **Outcome:** Moves listing to `APPROVED` (ready for public publishing) or `REJECTED`.

### 2.3 Regulatory Consultancy Case Oversight Desk
* **Caseload Management:** Oversees consultant assignments across active licensing applications.
* **Caseload Indicators:** Highlights consultants with > 10 active cases to prevent bottlenecks.
* **Administrative Reallocation:** Allows Super Admins to transfer stalled or abandoned cases to another consultant with full document history preservation.
* **Quotation Review:** Audits professional and statutory fee estimates before issuance to clients.

### 2.4 Order & Transaction Oversight Desk
* **Financial Ledger Oversight:** Complete breakdown of order subtotal, GST (CGST/SGST/IGST), shipping fees, and marketplace commission.
* **Refund Management:** Authorizes full or partial customer refunds with gateway credit note generation and stock re-allocation.

### 2.5 Centralized Audit Log & Activity Trail
* **Immutable Security Ledger:** Every administrative action (approval, rejection, fee edit, account suspension, role change) records an append-only log:
  * Timestamp (ISO 8601 UTC).
  * Actor ID & User Name.
  * Action Type (`VERIFY_MANUFACTURER`, `APPROVE_PRODUCT`, `ISSUE_REFUND`).
  * Target Entity & Entity UUID.
  * JSONB Delta (Before vs After snapshot).
  * IP Address & User Agent.
* **Zero Modification:** Audit records cannot be updated or deleted by any user, including Super Admins.
