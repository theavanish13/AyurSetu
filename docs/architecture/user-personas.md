# AyurSetu Architecture – User Personas & Stakeholder Profiles

**Document ID:** `AYU-ARC-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Role cards, Wizard, Portal views)

---

## 1. Stakeholder Ecosystem Overview

AyurSetu connects six distinct participant groups in the AYUSH ecosystem:

```
+-------------------------------------------------------------------------------+
|                        AYURSETU STAKEHOLDER DIRECTORY                         |
+-------------------------------------------------------------------------------+
|                                                                               |
|   1. AYUSH Manufacturers          <--->   4. Wholesale Distributors           |
|   (Licensed production owners)            (Stockists & bulk buyers)           |
|                                                                               |
|   2. Ayurvedic Brand Owners       <--->   5. Retail Customers                 |
|   (D2C & loan license brands)             (Consumers & Ayurvedic Vaidyas)     |
|                                                                               |
|   3. Regulatory Consultants       <--->   6. Internal Platform Admins         |
|   (SLA & pharmacognosy experts)           (Verification & Moderation Officers)|
|                                                                               |
+-------------------------------------------------------------------------------+
```

---

## 2. In-Depth Persona Profiles

### 2.1 Persona 1: Rajesh Sharma – Licensed AYUSH Manufacturer
* **Role:** Founder & Managing Director, Nirmal Ayur (Haridwar, Uttarakhand).
* **Technical Proficiency:** Moderate (desktop web, WhatsApp, email).
* **Environment:** Industrial factory premises, intermittent office connectivity.
* **Core Responsibilities:** Manufacturing Schedule T compliant medicines, facility expansion, renewals with Uttarakhand SLA, managing wholesale dispatch.
* **Primary System Journeys:**
  1. Onboarding via 5-step wizard with Form 25D license and GMP certificate upload.
  2. Submitting dynamic applications for product additions or export certification.
  3. Listing manufactured formulations with batch sizes, wholesale MOQ, and tiered prices.
  4. Responding to distributor RFQs with binding quotations within 48 hours.

### 2.2 Persona 2: Priya Deshmukh – D2C Ayurvedic Brand Owner
* **Role:** Co-Founder, Vanaushadhi Labs (Pune, Maharashtra).
* **Technical Proficiency:** High (Mac/Windows, SaaS tools, analytics dashboards).
* **Environment:** Modern corporate office, agile product development.
* **Core Responsibilities:** Brand strategy, packaging design, marketing Ayurvedic proprietary formulations manufactured via third-party loan license facilities.
* **Primary System Journeys:**
  1. Using the 4-question Classification Tool to confirm ASU Drug vs Cosmetic status.
  2. Uploading pack label artwork for regulatory claims review before printing.
  3. Tracking Loan License (Form 25E) progress with tripartite agreements.
  4. Managing retail product listings, consumer reviews, and inventory buffers.

### 2.3 Persona 3: Vikram Patel – Wholesale Distributor & Stockist
* **Role:** Managing Partner, Patel Ayurvedic Distributorship (Ahmedabad, Gujarat).
* **Technical Proficiency:** Moderate (mobile web, tablets, billing software).
* **Environment:** Wholesale distribution warehouse, regional trading hubs.
* **Core Responsibilities:** Sourcing bulk Ayurvedic pharmaceuticals for 250+ retail pharmacies, hospitals, and clinics across Western India.
* **Primary System Journeys:**
  1. Registering distributor account with GSTIN and wholesale drug sales credentials.
  2. Browsing wholesale catalog with tiered volume pricing and MOQ indicators.
  3. Compiling multi-product quote lists (`st.quote`) and submitting broadcast RFQs.
  4. Comparing competing manufacturer bids in a side-by-side matrix and issuing Purchase Orders.

### 2.4 Persona 4: Dr. Ananya Iyer – Retail Customer & Practitioner
* **Role:** Ayurvedic Vaidya & Wellness Consumer (Bengaluru, Karnataka).
* **Technical Proficiency:** High (smartphones, e-commerce apps).
* **Environment:** Clinic consultation room, residential home.
* **Core Responsibilities:** Purchasing authentic, adulteration-free classical formulations for patients and personal daily wellness.
* **Primary System Journeys:**
  1. Filtering catalog by category, dosage form (Kwath, Churna, Oil), and Verified Seller badge.
  2. Inspecting formulation attributes, classical text citations, and directions on PDP.
  3. Using 3-way product comparison to evaluate lowest price and quality.
  4. Doorstep delivery checkout with PIN code check, coupon discount, and UPI payment.

### 2.5 Persona 5: R. Menon – Senior AYUSH Regulatory Consultant
* **Role:** Accredited Regulatory Consultant & Pharmacognosy Advisor (AyurSetu Roster).
* **Technical Proficiency:** High (dual-monitor desktop setup, PDF annotation tools).
* **Environment:** Professional advisory chambers, remote consulting.
* **Core Responsibilities:** Reviewing formulation files, Schedule T audit reports, drafting government dossiers, and communicating statutory requisitions.
* **Primary System Journeys:**
  1. Case intake review on split-screen workspace with document annotation.
  2. Flagging specific document deficiencies (`v1` -> `v2`) with client action alerts.
  3. Drafting official query replies for State Licensing Authority hearings.
  4. Depositing approved licenses into the client vault and marking case completion.

### 2.6 Persona 6: Neha Kapoor – Admin & Verification Officer
* **Role:** Internal Operations & Quality Lead (AyurSetu Platform).
* **Technical Proficiency:** Expert (Admin back-office consoles, audit log inspectors).
* **Environment:** AyurSetu Operations Headquarters.
* **Core Responsibilities:** Vetting manufacturer credentials, screening catalog products against Schedule E1 poison lists, reallocating consultant caseloads.
* **Primary System Journeys:**
  1. Reviewing pending organization onboarding files on the Verification Desk.
  2. Approving verified seller status and assigning the public security badge.
  3. Auditing product descriptions and labels on the Product Moderation Desk.
  4. Inspecting immutable audit logs and exporting compliance reports.
