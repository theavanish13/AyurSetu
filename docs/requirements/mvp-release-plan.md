# AyurSetu MVP Scope Definition & Release Gate Criteria

**Document ID:** `AYU-MVP-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Phased Release Roadmap

To balance rapid market entry with statutory compliance, platform delivery is structured into 3 distinct progressive release milestones:

```
+-------------------------------------------------------------------------------+
|                       AYURSETU PROGRESSIVE RELEASE GATES                      |
+-------------------------------------------------------------------------------+
|                                                                               |
|   [ MVP-1: ALPHA ]             [ MVP-2: BETA ]          [ MVP-3: COMMERCIAL ] |
|   * Core Auth & Roles          * Product Catalogue      * B2C Checkout & Cart |
|   * Org Onboarding             * Catalog Moderation     * GST Tax Invoicing   |
|   * Document Vault             * Faceted Search         * Payment Gateway     |
|   * 6 Regulatory Services      * B2B RFQ Creation       * B2B PO Issuance     |
|   * Basic Case Tracking        * Supplier Bidding       * Admin Governance    |
|   * Fee Estimator              * Comparison Matrix      * Audit Log Viewer    |
|                                                                               |
+-------------------------------------------------------------------------------+
```

---

## 2. Release Gate Boundaries & Deliverables

### 2.1 Release Gate 1: Alpha (MVP-1) – "Compliance Foundation"
* **Target Audience:** Internal staff, pilot manufacturers (5), selected regulatory consultants.
* **Core Deliverables:**
  * User registration and JWT authentication with multi-tenant organization context switching.
  * Organization onboarding wizard with document vault uploads.
  * Service catalog for 6 AYUSH services with dynamic intake questionnaires.
  * Interactive formulation classification tool and fee estimator.
  * 10-stage regulatory case tracking timeline and consultant assignment.
* **Exit Gate Criteria:** 5 pilot regulatory applications successfully filed and tracked through milestone stages.

### 2.2 Release Gate 2: Beta (MVP-2) – "Catalogue & Wholesale Procurement"
* **Target Audience:** 50 verified AYUSH manufacturers, 20 registered distributors.
* **Core Deliverables:**
  * 8-category product taxonomy, formulation attribution, and multi-variant SKUs.
  * Admin product moderation desk with automated Schedule E1 poison check.
  * Public catalog discovery with faceted filters and 3-way product comparison.
  * B2B wholesale pricing tables with MOQ enforcement.
  * B2B RFQ creation, broadcast, supplier bid submission, and comparison matrix.
* **Exit Gate Criteria:** 100+ compliant products approved; 10 B2B RFQs successfully converted to accepted quotes.

### 2.3 Release Gate 3: Commercial Release (MVP-3) – "Full Commerce & Operations"
* **Target Audience:** Public retail consumers across India, national distributor network.
* **Core Deliverables:**
  * B2C shopping cart, guest cart synchronization, and PIN-code delivery validation.
  * Payment gateway integration (UPI, Card, NetBanking, COD) with webhook idempotency.
  * Statutory GST invoice generation (PDF) and courier AWB shipment tracking.
  * Verified Buyer product reviews with claim-moderation filters.
  * Full administrative governance console, CMS knowledge hub, and immutable audit logs.
* **Exit Gate Criteria:** Zero critical security vulnerabilities; CI/CD test pass rate 100%; Core Web Vitals LCP < 1.2s.
