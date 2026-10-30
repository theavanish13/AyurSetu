# AyurSetu Architecture – Organization Onboarding Journeys

**Document ID:** `AYU-JRN-002`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (5-Step Wizard, 4 Verification Levels, Plans)

---

## 1. 5-Step Seller Registration Wizard

The manufacturer and brand owner onboarding process follows the 5-step wizard established in `AyurSetu-Website (2).html`:

```mermaid
graph LR
    S1[1. Account Setup<br/>Role & Credentials] --> S2[2. Business Info<br/>Legal Entity, PAN, GSTIN]
    S2 --> S3[3. Facility & Licences<br/>Premises, Type, Expiry]
    S3 --> S4[4. Document Vault<br/>Upload Licences & GMP]
    S4 --> S5[5. Review & Submit<br/>Agreement & Reference]
    S5 --> Desk[Verification Queue<br/>AS-MFR-YYYY-XXXX]
```

### Step Breakdown:
1. **Step 1: Account Setup:**
   * Selects organization type: **Manufacturer** (own licensed facility), **Brand Owner** (loan license via 3rd party), or **Approved Distributor** (wholesale stockist).
   * Inputs name, work email, mobile number, and password.
2. **Step 2: Business Information:**
   * Legal business name, business constitution (Private Limited, LLP, Partnership, Proprietorship, Public Limited), PAN number (validated: `[A-Z]{5}[0-9]{4}[A-Z]{1}`), GSTIN, registered office address, and authorized representative.
3. **Step 3: Manufacturing Facility & Licences:**
   * Physical facility address.
   * Licence Type: `ASU drug manufacturing licence`, `Loan licence`, `FSSAI licence`, `Cosmetic manufacturing licence`, or `Not licensed yet`.
   * Licence number, issuing authority (e.g. State Licensing Authority), and validity date.
   * Quality certifications checklist: GMP (Schedule T), ISO 9001, Organic / NPOP.
   * *Fallback:* If "Not licensed yet", applicant is guided to select Manufacturing Licence Assistance immediately.
4. **Step 4: Document Vault Upload:**
   * Drag-and-drop file vault for: PAN Card (Required), Facility Address Proof (Required), Manufacturing / Loan Licence (Required for listing), and GMP Certificate (Optional).
5. **Step 5: Review & Submission:**
   * Summary review of all staged data, acceptance of the **Seller Agreement** and Privacy Policy, submission to admin verification queue, and generation of a tracking reference code (`AS-MFR-2026-0148`).

---

## 2. 4 Levels of Progressive Seller Verification

```
+-------------------------------------------------------------------------------+
|                       FOUR LEVELS OF PROGRESSIVE VERIFICATION                 |
+-------------------------------------------------------------------------------+
|                                                                               |
|   [ Level 1: Account ]     --> Email and mobile confirmed via OTP.            |
|                                                                               |
|   [ Level 2: Business ]    --> Legal entity, PAN, GSTIN, and authorized rep.  |
|                                                                               |
|   [ Level 3: Documents ]   --> State manufacturing licence & GMP certificates |
|                                audited against SLA records. [Verified Badge]  |
|                                                                               |
|   [ Level 4: Product ]     --> Category, label claims, Schedule E1 poison,    |
|                                and COA reviewed per product prior to listing. |
|                                                                               |
+-------------------------------------------------------------------------------+
```
