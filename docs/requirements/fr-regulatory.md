# AyurSetu Functional Requirements – Regulatory Consultancy Domain

**Document ID:** `AYU-FR-REG`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Services, Classification, Fee Estimator, Tracking)

---

## 1. Service Catalog & Intake Requirements

* **FR-REG-001 (Service Catalog Display):** The platform SHALL present an interactive catalog of 6 standardized AYUSH regulatory services (Manufacturing License, Loan License, Classification, Label Review, GMP Readiness, Export Documentation) detailing starting fee (INR), turnaround timeline, prerequisites, and scope inclusions.
* **FR-REG-002 (Dynamic Intake Questionnaire):** The system SHALL render dynamic questionnaires tailored to the selected regulatory service, capturing business type, formulation details, premise status, and applicant contact details.
* **FR-REG-003 (Document Checklist Generation):** Upon service selection, the platform SHALL automatically generate a category-specific document checklist distinguishing mandatory requirements from conditional requirements.
* **FR-REG-004 (Draft Application Persistence):** The system SHALL allow authenticated clients to save application progress as drafts and resume filing without data loss.
* **FR-REG-005 (Tracking Identifier Issuance):** Upon application submission, the system SHALL assign an immutable reference tracking code formatted as `AS-REG-YYYY-XXXX`.

---

## 2. Formulation Classification & Compliance Assessment

* **FR-REG-006 (Interactive Classification Checker):** The platform SHALL provide a 4-question classification tool evaluating intended purpose, formulation basis, administration route, and disease claims.
* **FR-REG-007 (Decision Tree Routing):** The classification engine SHALL categorize inputs into: "Likely an Ayurvedic Drug", "Likely a Health Supplement", "Likely a Cosmetic", or "Other/Unclear".
* **FR-REG-008 (Statutory Treatment Rule):** If an applicant selects therapeutic purpose (`treat`) OR disease claims (`yes`), the system SHALL classify the product under the ASU Drug Licensing pathway.
* **FR-REG-009 (Nutraceutical Separation Rule):** Products described as food or general wellness supplements without disease claims SHALL be mapped to the FSSAI framework.
* **FR-REG-010 (Schedule T GMP Checklist):** The platform SHALL offer a digital Schedule T walkthrough checklist auditing factory layout, water purification, batch record SOPs, and HVAC requirements, calculating a percentage readiness score.

---

## 3. Case State Machine & Tracking

* **FR-REG-011 (Sequential State Transitions):** Every regulatory case SHALL transition strictly across 10 defined stages: `New enquiry` -> `Classification review` -> `Documents pending` -> `Assessment completed` -> `Quotation sent` -> `Payment pending` -> `In progress` -> `Submitted` -> `Query received` -> `Completed`.
* **FR-REG-012 (State Action Metadata):** Every state change SHALL record the active status, next expected action, responsible party (`Client` vs `Consultant`), and due date.
* **FR-REG-013 (Case Activity Stream):** The platform SHALL maintain an append-only timeline displaying all milestones, uploads, remarks, and official submission acknowledgements.
* **FR-REG-014 (Public Case Tracking):** Users SHALL be able to look up case progress using their reference code and registered email/mobile.
* **FR-REG-015 (Escalation Alerts):** If a case remains in `Query received` with no client response within 5 days of due date, the system SHALL dispatch automated SMS and email reminders.

---

## 4. Fee Quotation & Consultant Workspace

* **FR-REG-016 (Dynamic Fee Estimator):** The platform SHALL calculate fee estimates using: `BasePrice + (0.60 * BasePrice * (N - 1)) + PriorityFee(25%) + GST(18%)`.
* **FR-REG-017 (Tax Segregation):** Professional consultancy fees and statutory government fees SHALL be explicitly itemized on all quotation documents.
* **FR-REG-018 (Client Digital Approval):** Clients SHALL be required to check terms agreement and submit a digital acceptance record before a case advances to `Payment pending`.
* **FR-REG-019 (Consultant Assignment):** Regulatory administrators SHALL assign certified consultants to cases based on caseload capacity and specialization.
* **FR-REG-020 (Split-Screen Document Review):** The consultant workspace SHALL display application details and document PDF previews side-by-side.
* **FR-REG-021 (Document Deficiency Tagging):** Consultants SHALL be empowered to mark specific uploaded files as `Changes requested` with mandatory review notes.
* **FR-REG-022 (Document Version Control):** Uploading a revised document SHALL preserve the previous file as `v1` and create `v2` without silent overwrites.
* **FR-REG-023 (Query Memo Generation):** The system SHALL generate formatted deficiency response dossiers for submission to State Licensing Authorities.
* **FR-REG-024 (Authority Response Log):** Official government filing acknowledgements and query notices SHALL be archived on the case dashboard.
* **FR-REG-025 (Case Completion Sign-off):** Moving a case to `Completed` SHALL require the final granted licence or written legal opinion to be deposited in the client's Document Vault.
* **FR-REG-026 through FR-REG-030:** Specify consultant workload re-balancing, milestone payment escrow, multi-facility profiles, service cancellation, and archive retrieval.
