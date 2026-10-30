# AyurSetu Functional Requirements – Admin & Operations Governance Domain

**Document ID:** `AYU-FR-ADM`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Verification levels, Moderation, Audit trail)

---

## 1. Identity, Roles & Multi-Tenant Governance

* **FR-ADM-001 (Role Segregation):** The system SHALL enforce strict separation between platform roles (`SUPER_ADMIN`, `ADMIN`, `VERIFICATION_OFFICER`, `PRODUCT_MODERATOR`) and organization tenant roles (`SELLER_OWNER`, `SELLER_STAFF`, `DISTRIBUTOR`, `CONSULTANT`, `CUSTOMER`).
* **FR-ADM-002 (Tenant Data Scoping):** All database queries for organization resources SHALL filter strictly by the active `organization_id` transmitted via `X-Organization-Id`.
* **FR-ADM-003 (Context Switching):** Users belonging to multiple organizations SHALL be able to switch their active tenant session without re-authenticating.
* **FR-ADM-004 (Account Suspension):** Administrators SHALL have the authority to suspend users or entire organizations, immediately invalidating active JWT tokens and sessions.

---

## 2. Organization Verification Review Desk

* **FR-ADM-005 (4-Level Verification Pipeline):** The verification desk SHALL track organizations across Level 1 (Account OTP), Level 2 (PAN/GSTIN), Level 3 (AYUSH Licence/GMP), and Level 4 (Product Moderation).
* **FR-ADM-006 (Verification Queue Sorting):** Pending verification cases SHALL be queued by submission timestamp and SLA priority.
* **FR-ADM-007 (Side-by-Side Document Inspection):** Verification officers SHALL inspect uploaded license certificates, facility layouts, and rent agreements alongside company metadata.
* **FR-ADM-008 (Approval & Badging):** Approving Level 3 verification SHALL automatically update organization status to `VERIFIED` and render the public Verified Seller Badge.
* **FR-ADM-009 (Rejection & Deficiency Workflow):** Rejecting an onboarding submission SHALL mandate structured deficiency notes and trigger client notification for resubmission.

---

## 3. Product Catalog Moderation & Statutory Screening

* **FR-ADM-010 (Pre-Publication Moderation Queue):** All new products and variant modifications SHALL enter a `PENDING_MODERATION` queue before public visibility.
* **FR-ADM-011 (Automated Schedule E1 Poison Check):** The system SHALL parse active ingredients against the Drugs and Cosmetics Schedule E1 list, flagging prohibited or poisonous herbs.
* **FR-ADM-012 (Label Claim Verification):** Moderators SHALL review uploaded label artwork PDFs against the Drugs and Magic Remedies Act to ensure no false disease-cure claims are made.
* **FR-ADM-013 (Moderation Actions):** Moderators SHALL have the authority to `APPROVE`, `REJECT`, or flag listings for seller revision with field-level annotations.

---

## 4. Central Document Vault & Audit Logging

* **FR-ADM-014 (Document Pre-Signed Access):** Files deposited in the vault SHALL only be accessible via time-limited (15-minute) pre-signed URLs.
* **FR-ADM-015 (License Expiration Tracker):** The system SHALL compute days-to-expiry for all licenses and GMP certificates, raising dashboard alerts at 60, 30, and 15 days.
* **FR-ADM-016 (Immutable Security Audit Ledger):** Every administrative state change SHALL append a permanent record to the `AuditLog` table capturing actor ID, timestamp, action type, and JSON before/after snapshots.
* **FR-ADM-017 through FR-ADM-030:** Specify CMS knowledge base publishing, customer dispute ticket routing, payment gateway transaction reconciliation, and platform feature flag toggling.
