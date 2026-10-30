# AyurSetu PRD – Regulatory Consultancy Platform Domain

**Document ID:** `AYU-PRD-002`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Services, Fee Estimator, Classification Tool, Tracking)

---

## 1. Domain Overview

The **Regulatory Consultancy Platform** is AyurSetu's legal and advisory backbone. It guides manufacturers and brand owners through the statutory requirements of the Ministry of AYUSH, State Licensing Authorities (SLAs), and FSSAI.

The platform provides fixed-price starting packages, dynamic client questionnaires, private document vaults, and an interactive state machine tracking every application from initial inquiry to final certificate issuance.

---

## 2. Core Service Catalog & Specifications

AyurSetu formalizes 6 standardized regulatory service offerings:

| Service ID | Service Name | Starting Fee | Typical Timeline | Statutory Target | Included Scope |
|---|---|---|---|---|---|
| `mfg` | **Manufacturing Licence Assistance** | ₹24,999 + GST | 4–8 Weeks | Form 24D / 25D (ASU Drug) | Product classification, Schedule T premise walkthrough checklist, document drafting, query response support, dedicated consultant. |
| `loan` | **Loan Licence Support** | ₹14,999 + GST | 3–5 Weeks | Form 25E (Loan Licence) | Host facility document coordination, manufacturing agreement drafting, submission support, query resolution. |
| `class` | **Product Classification** | ₹2,999 + GST | 3 Working Days | Legal Opinion Memo | Formulation and ingredient analysis, intended use review, written classification note (Drug vs Supplement vs Cosmetic). |
| `label` | **Label & Claims Review** | ₹4,999 + GST | 5 Working Days | Compliance Sign-off | Mandatory declaration audit, prohibited disease claim scan (DMR Act), marked-up PDF artwork revisions, version audit. |
| `gmp` | **GMP & Compliance Guidance** | ₹19,999 + GST | 2–4 Weeks | Schedule T Readiness | Facility readiness checks, SOP templates, quality control gap assessment, staff training session. |
| `export` | **Export Documentation** | ₹12,999 + GST | 2–4 Weeks | WHO-GMP / COPP / FSC | Target market regulation summary, export document assembly, certificate request support, packaging compliance. |

---

## 3. Dynamic Fee Estimator Algorithm

The platform provides clients with an upfront, transparent cost estimator:

### Mathematical Model:
```
Subtotal = SUM(ServiceBasePrice) + PerProductAddon
Where:
- For 'class' (Classification) and 'label' (Label Review):
  PerProductAddon = BasePrice + (0.60 * BasePrice * (ProductCount - 1))
- For fixed services ('mfg', 'loan', 'gmp', 'export'):
  Charge = BasePrice (fixed per facility/case)

PriorityProcessing = isPriority ? (0.25 * Subtotal) : 0
TotalTaxable = Subtotal + PriorityProcessing
GST = TotalTaxable * 0.18 (Statutory 18% GST)
GrandTotal = TotalTaxable + GST
```

*Note: Government statutory treasury fees are billed separately at actuals.*

---

## 4. Interactive Formulation Classification Engine

To determine the legal regulatory pathway before investing in licensing or packaging, AyurSetu specifies a 4-dimensional classification decision matrix:

### Input Dimensions:
1. **Intended Purpose:**
   * `treat`: Treating or managing a medical health condition.
   * `well`: General wellbeing, daily nutrition, or vitality.
   * `care`: Cleansing, grooming, beautifying, or personal care.
   * `unsure`: Unclear.
2. **Formulation Basis:**
   * `classical`: Exact formula cited in 1st Schedule classical Ayurvedic treatises (Charaka Samhita, Sushruta Samhita, AFI).
   * `proprietary`: Novel patent formulation with Ayurvedic active botanicals.
   * `food`: Dietary ingredients regulated under Food Safety and Standards (FSSAI).
   * `cosmetic`: Topical toiletry formulation.
3. **Route of Administration:**
   * `oral`: Swallowed (tablet, syrup, powder, capsule).
   * `topical`: Applied externally to skin, hair, or nails.
   * `mouth`: Buccal / oral cavity use without swallowing (toothpaste, mouth gargle).
   * `other`: Inhalation, nasal drops (Nasya).
4. **Disease / Therapeutic Claims:**
   * `yes`: Mentions diseases, ailments, or pathological conditions.
   * `no`: General wellness benefits only.
   * `unsure`: Draft claims pending review.

### Decision Engine Rules:
* If `purpose == 'treat'` OR `basis IN ('classical', 'proprietary')` OR `claims == 'yes'`:
  * **Result:** **"Likely an Ayurvedic Drug"** (ASU Licensing Pathway via Form 24D/25D/25E).
* If `basis == 'food'` OR (`purpose == 'well'` AND `use == 'oral'`):
  * **Result:** **"Likely a Health Supplement"** (FSSAI Nutraceuticals Framework). Disease claims strictly prohibited.
* If `purpose == 'care'` OR `basis == 'cosmetic'` OR `use IN ('topical', 'mouth')`:
  * **Result:** **"Likely a Cosmetic"** (Cosmetics Rules 2020). Cleansing and beautifying only.
* If answers conflict or are marked `unsure`:
  * **Result:** **"Other or Unclear"** (Escalate to regulatory specialist for written advisory).

---

## 5. Regulatory Case Management Lifecycle & State Machine

Every regulatory case moves through a strict 10-stage sequential state machine:

```mermaid
stateDiagram-v2
    [*] --> NewEnquiry: Client Submits Questionnaire
    NewEnquiry --> ClassificationReview: Consultant Assigned
    ClassificationReview --> DocumentsPending: Checklist Generated
    DocumentsPending --> AssessmentCompleted: Client Uploads Files
    AssessmentCompleted --> QuotationSent: Consultant Prepares Estimate
    QuotationSent --> PaymentPending: Client Approves Scope
    PaymentPending --> InProgress: Milestone Fee Paid
    InProgress --> Submitted: Application Filed with SLA
    Submitted --> QueryReceived: Authority Raises Requisition
    QueryReceived --> InProgress: Client/Consultant Answers Query
    Submitted --> Completed: Licence / Certificate Granted
    Completed --> [*]
```

### Status Definitions:
1. `New enquiry`: Initial request received from client portal.
2. `Classification review`: Formulation and proposed claims under legal review.
3. `Documents pending`: Category-specific document checklist issued; waiting for client files.
4. `Assessment completed`: Scope and statutory feasibility confirmed by consultant.
5. `Quotation sent`: Professional fees, government fees, and scope shared.
6. `Payment pending`: Client reviewing quotation and digital agreement.
7. `In progress`: Milestone payment confirmed; consultant actively drafting application dossier.
8. `Submitted`: Application officially lodged with SLA / AYUSH department; government filing acknowledgment recorded.
9. `Query received`: Authority requisition received; consultant drafts rectification memo with client.
10. `Completed`: Formal licence or opinion delivered to client dashboard; case archived.

---

## 6. Consultant Review Workspace & Document Versioning

* **Split-Screen Workspace:** Consultant views applicant data and PDF document previews side-by-side.
* **Deficiency Tagging:** Consultant can flag individual uploaded files (e.g., "Premises layout missing HVAC exhaust detail", "Label claims disease cure") with high-visibility tags.
* **Strict Versioning:** Uploading a revised file marks the prior version as `v1 (Superseded)` and creates `v2 (Under Review)`. No file is ever overwritten silently.
