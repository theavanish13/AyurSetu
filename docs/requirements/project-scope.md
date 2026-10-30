# AyurSetu Scope Definition & Boundaries

**Document ID:** `AYU-SCP-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. In-Scope Functional Inventory

1. **Regulatory Consultancy Domain:**
   * Dynamic intake questionnaires for 6 AYUSH services.
   * Product classification tool and Schedule T GMP checklist.
   * End-to-end case tracking state machine (10 stages).
   * Consultant split-screen document review workspace.
   * Fee quotation generation with automatic 18% GST calculation.
2. **Marketplace & Commerce Domain:**
   * 8-category AYUSH product catalogue with multi-variant SKUs.
   * Verified manufacturer badging and catalog moderation desk.
   * Faceted search, filtering, product comparison, and image zoom.
   * B2C shopping cart, guest cart merging, and tax calculations.
   * B2B wholesale pricing tiers, MOQ enforcement, and bulk discounts.
   * B2B RFQ creation, supplier bidding broadcast, and comparison matrix.
   * Milestone Purchase Orders and courier AWB delivery tracking.
3. **Admin & Operations Domain:**
   * Multi-tenant user, role, and organization management.
   * Document vault with pre-signed URLs and expiration tracking.
   * Immutable audit logging of all sensitive administrative actions.

---

## 2. Explicit Out-of-Scope Demarcation

The following activities are strictly out-of-scope for the AyurSetu software platform:
* **Direct Government API Integration:** Official state licensing portals lack uniform open APIs; submissions are prepared by consultants for filing through official governmental statutory processes.
* **Physical Laboratory Testing:** Heavy metal, microbial, and pesticide chemical testing are conducted by certified third-party NABL labs; AyurSetu only stores and verifies Certificate of Analysis (COA) documents.
* **Physical Logistics Fleet:** Delivery fulfillment utilizes third-party 3PL logistics APIs (e.g. Shiprocket, Delhivery); AyurSetu does not operate warehouses or delivery vehicles.
* **Custom Proprietary Hardware:** No IoT sensor or hardware manufacturing.
