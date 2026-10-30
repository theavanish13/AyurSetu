# AyurSetu Architecture – Quality Assurance & Journey Verification Runbook

**Document ID:** `AYU-TST-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Runbook Purpose & Scope

This runbook establishes the end-to-end (E2E) testing matrix and manual/automated verification procedures for all user personas, journeys, state machines, and permission gates defined in Phase 2.

```mermaid
flowchart LR
    Unit[1. Unit & Guard Tests<br/>Jest / NestJS Test] --> API[2. API E2E Integration<br/>Supertest / PostgreSQL]
    API --> Browser[3. Browser E2E Journeys<br/>Playwright Multi-Persona]
    Browser --> Signoff[4. Production Readiness Signoff]
```

---

## 2. Persona Test Execution Matrix

| Test Suite ID | Target Persona | Journey Tested | Expected Critical Outcome | Verification Method |
| :--- | :--- | :--- | :--- | :--- |
| **TC-AUTH-01** | *Ananya Sharma* (Buyer) | Self-registration & OTP verification | Account created with `CUSTOMER` role, OTP delivered, auto-login with JWT. | Automated Supertest |
| **TC-AUTH-02** | *Any User* | Expired JWT token refresh rotation | 401 intercepted, silent refresh called, new token pair issued without session drop. | Playwright e2e |
| **TC-ONBD-01** | *Dr. Vikram Patel* (Manufacturer) | 5-Step Seller Wizard submission | Organization created with status `PENDING_REVIEW`, documents in vault, ref `AS-MFR-2026-XXXX` generated. | Playwright e2e |
| **TC-ONBD-02** | *Dr. Vikram Patel* | Form 25D license validation | Invalid license format rejected; Schedule T checklist required. | Unit / Form Zod |
| **TC-VERF-01** | *Officer Vikramaditya* | Level 1 to 3 Verification Approval | Status becomes `VERIFIED`, Verified Seller Badge activates on all live SKUs. | Playwright e2e |
| **TC-REG-01** | *Priya Nair* (Brand Owner) | Fee Estimator & Service Application | Case status = `NEW_ENQUIRY`, fee estimate matches prototype math (Base + Form 24D fee). | Automated Jest |
| **TC-REG-02** | *Ramesh Menon* (Consultant) | 10-stage Case Progression & Quotation | State transitions through all 10 stages; SLA timers activate and record. | Supertest E2E |
| **TC-MKT-01** | *Ananya Sharma* (Buyer) | 3-Way Product Comparison Tray | Up to 3 products compared side-by-side on ingredients, references, certifications. | Playwright e2e |
| **TC-MKT-02** | *Ananya Sharma* | B2C Checkout & 15m Cart Stock Lock | Redis lock holds stock for 15 mins; expires and releases if abandoned. | Redis integration test |
| **TC-B2B-01** | *Rajesh Gupta* (Distributor) | Wholesale Gating & 5× MOQ Discount | Retail buyer sees MSRP; verified distributor sees wholesale price & 8% bulk discount tier. | Playwright e2e |
| **TC-B2B-02** | *Rajesh Gupta* | Multi-Item RFQ Builder (`st.quote`) | Tender broadcast to verified manufacturers; supplier bidding matrix generates side-by-side. | Supertest E2E |
| **TC-SEC-01** | *Tenant Isolation* | Cross-organization resource access | Seller A cannot read, edit, or access Seller B's orders, RFQs, or vault documents (403 Forbidden). | Supertest E2E |
| **TC-SEC-02** | *Compliance Gate* | Schedule E1 Poison detection | System blocks live marketplace indexing of unflagged E1 formulation until Level 4 moderation clearance. | Supertest E2E |

---

## 3. Automated Test Execution Commands

### 3.1 Unit & Authorization Guard Suite
```bash
# Run NestJS unit and RBAC guard tests
npm run test --workspace=apps/api
```

### 3.2 Supertest E2E Multi-Tenant API Suite
```bash
# Run API integration tests against dedicated test database
npm run test:e2e --workspace=apps/api
```

### 3.3 Playwright Multi-Persona Browser Journeys
```bash
# Run Playwright E2E suites across public and admin frontends
npm run test:e2e --workspace=apps/web
npm run test:e2e --workspace=apps/admin
```

---

## 4. Phase 2 Completion Criteria & Sign-Off Checklist

- [x] All 6 user personas documented with operational parameters, technical roles, and business goals.
- [x] Platform roles and Organization roles separated cleanly into dual-tenancy architecture.
- [x] Granular permissions registry defined with 40+ permissions across 7 domains.
- [x] Role-Permission Matrix mapped with zero privilege over-provisioning.
- [x] Resource Ownership ABAC rules specified for cross-tenant isolation.
- [x] 5-Step Seller Wizard and 4 Progressive Verification Levels aligned with prototype.
- [x] 10-Stage Regulatory Case State Machine mapped with SLA timers.
- [x] 8-Category B2C marketplace taxonomy, 3-way comparison matrix, and 5-stage tracking documented.
- [x] Wholesale B2B pricing model (Base MOQ + 8% 5× MOQ discount) and multi-item RFQ builder specified.
- [x] Admin governance, product moderation, and Schedule E1 compliance controls detailed.
- [x] Edge case handling documented for payment drops, inventory race conditions, and license lapses.
- [x] NestJS Guard & Decorator access control pipeline designed with client-side `<Gatekeeper>`.
- [x] Quality Assurance Runbook established with full verification test matrix.
