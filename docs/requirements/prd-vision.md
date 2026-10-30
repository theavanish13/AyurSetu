# AyurSetu PRD – Platform Vision, Strategic Objectives & User Personas

**Document ID:** `AYU-PRD-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Author:** Technical Architecture & Product Management Team  

---

## 1. Executive Summary & Market Background

The Indian AYUSH (Ayurveda, Yoga & Naturopathy, Unani, Siddha, Homoeopathy) industry represents a ₹1.5+ Lakh Crore domestic and export market experiencing rapid consumer adoption. However, market growth is severely bottlenecked by dual friction points:

1. **Regulatory Complexity:** Manufacturers and brand owners struggle to navigate the Drugs and Cosmetics Act (1940), State Licensing Authority (SLA) procedures, Schedule T Good Manufacturing Practices (GMP), classical vs proprietary product classification, and label claims compliance under the Drugs and Magic Remedies Act (1954).
2. **Commercial Fragmentation:** Genuine manufacturers lack transparent distribution channels. Distributors face opaque minimum order quantities (MOQ) and price gouging, while retail customers encounter counterfeit or substandard products lacking verified AYUSH licensing credentials.

**AyurSetu** is the integrated digital bridge ("Setu") uniting **AYUSH Regulatory Consultancy** with a **Verified B2B/B2C Marketplace** on a single unified platform.

---

## 2. Platform Value Proposition

```
+-------------------------------------------------------------------------------+
|                        AYURSETU CORE ECOSYSTEM                                |
+-------------------------------------------------------------------------------+
|                                                                               |
|   [ AYUSH Regulatory Consultancy ]     <--->     [ Verified Marketplace ]     |
|   * Manufacturing Licences                       * B2C Retail Discovery       |
|   * Loan Licence Coordination                    * B2B Wholesale Tiers & MOQ  |
|   * Schedule T GMP Audits                        * Dynamic RFQ & Bidding      |
|   * Formulation Classification                   * Verified Seller Badging    |
|   * Label & Claims Review                        * Batch Quality Verification |
|   * Export (COPP / FSC) Support                  * Milestone PO Tracking      |
|                                                                               |
+-------------------------------------------------------------------------------+
|                 CENTRALIZED IDENTITY, TENANT & DOCUMENT VAULT                 |
+-------------------------------------------------------------------------------+
```

* **For Manufacturers:** Fast-track licensing support with a dedicated consultant, private document vault, and instant access to retail and wholesale distribution upon license approval without re-entering business records.
* **For Brand Owners:** Streamlined loan license assistance with host facilities, label artwork reviews, and storefront setup.
* **For Distributors:** Transparent tiered volume discounts, direct manufacturer quotations, and verified license credentials for every supplier.
* **For Consumers:** Direct-from-source Ayurvedic medicines, proprietary remedies, and herbal cosmetics with guaranteed regulatory authenticity.

---

## 3. Target User Personas

### 3.1 Persona 1: Rajesh Sharma – Traditional AYUSH Manufacturer
* **Role:** Founder & Managing Director, Nirmal Ayur (Haridwar, Uttarakhand).
* **Profile:** 20 years in classical Ayurvedic manufacturing (Asava, Arishta, Taila, Churna). Owns a licensed production facility.
* **Pain Points:** Complex state licensing renewals, frequent changes in GMP Schedule T mandates, difficulty reaching distributors outside North India, paper-heavy documentation.
* **Goals:** Expand into national B2B distribution, obtain export clearance (COPP), track license applications transparently, and automate bulk quotation management.

### 3.2 Persona 2: Priya Deshmukh – D2C Ayurvedic Brand Owner
* **Role:** Founder, Vanaushadhi Labs (Pune, Maharashtra).
* **Profile:** Digital native brand selling modern herbal supplements and women's wellness formulations through third-party contract manufacturing.
* **Pain Points:** Securing Loan Licences (Form 25E), verifying that label marketing claims comply with the Drugs and Magic Remedies Act, establishing reliable wholesale relationships.
* **Goals:** Rapid product classification (Drug vs Supplement vs Cosmetic), compliant packaging artwork sign-off, and selling to retail customers across India.

### 3.3 Persona 3: Vikram Patel – Wholesale Distributor & Stockist
* **Role:** Chief Procurement Officer, Patel Ayurvedic Distributorship (Ahmedabad, Gujarat).
* **Profile:** Supplies 250+ Ayurvedic clinics, pharmacies, and wellness stores across Western India.
* **Pain Points:** Unknown vendor reliability, fake license copies, fragmented price discovery, lack of MOQ transparency.
* **Goals:** Sourcing directly from verified manufacturers, accessing tiered bulk discounts (e.g., 5× MOQ discount brackets), submitting multi-product RFQs, and tracking batch dispatch.

### 3.4 Persona 4: Dr. Ananya Iyer – Retail Customer & Practitioner
* **Role:** Ayurvedic Vaidya & Consumer (Bengaluru, Karnataka).
* **Profile:** Recommends and purchases authentic classical formulations for clinical practice and personal wellness.
* **Pain Points:** Proliferation of unverified cosmetics posing as Ayurvedic medicines, lack of ingredient disclosure on commercial portals.
* **Goals:** Filter products by dosha, classical text references, and authentic certification badges; reliable doorstep delivery.

### 3.5 Persona 5: R. Menon – AYUSH Regulatory Consultant
* **Role:** Senior Regulatory Advocate & Pharmacognosy Expert (AyurSetu Network).
* **Profile:** 15+ years retired State Licensing Officer and AYUSH compliance auditor.
* **Pain Points:** Chaotic email attachments, untracked client document revisions, repetitive deficiency notices.
* **Goals:** Structured digital workspace with split-screen document annotation, version-controlled artwork review, and automated milestone tracking.

### 3.6 Persona 6: Neha Kapoor – Admin & Verification Officer
* **Role:** Internal Operations & Quality Lead (AyurSetu Platform).
* **Profile:** Responsible for platform trust, manufacturer credential vetting, catalog moderation, and audit compliance.
* **Pain Points:** Preventing fraudulent sellers from uploading unverified products, tracking Schedule E1 poison declarations.
* **Goals:** Comprehensive moderation desk with one-click verification, immutable audit logging, and automated renewal alerts.

---

## 4. Key Performance Indicators (KPIs)

| Objective | Metric | Baseline | Target (12 Mo) |
|---|---|---|---|
| **Regulatory Efficiency** | Application preparation turnaround | 45 Days | < 14 Days |
| **Consultancy Conversion** | Inquiry to paid consultation conversion | 8% | >= 25% |
| **Marketplace Trust** | % Active sellers with verified AYUSH license | Industry avg 40% | 100% |
| **Wholesale Turnaround** | RFQ broadcast to supplier quotation | 7 Days | < 48 Hours |
| **Platform Reliability** | API response latency (p95) | — | < 250ms |
| **Uptime SLA** | Production system availability | — | 99.9% |
