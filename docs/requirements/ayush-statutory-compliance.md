# AyurSetu Statutory AYUSH Regulatory Compliance Specifications

**Document ID:** `AYU-CMP-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by:** Indian Drugs and Cosmetics Act (1940), Schedule T GMP, Schedule E1

---

## 1. Statutory Legal Framework

Ayurvedic, Siddha, and Unani (ASU) medicines and cosmetics in India are strictly governed by:

1. **The Drugs and Cosmetics Act, 1940 (Chapter IV-A):**
   * Section 3(a): Definition of Ayurvedic, Siddha, or Unani drug.
   * Section 33EEA: Treatment of adulterated, spurious, and misbranded ASU drugs.
2. **The Drugs and Cosmetics Rules, 1945:**
   * **Rule 151 to 159:** Standards and licensing procedures for ASU drug manufacture.
   * **Form 24D:** Application for grant/renewal of manufacturing licence.
   * **Form 25D:** Official grant of licence to manufacture ASU drugs.
   * **Form 24E / 25E:** Application and grant of Loan Licences for third-party brand owners.
3. **Schedule T Good Manufacturing Practices (GMP):**
   * Mandates strict physical requirements for factory premises, water quality, drainage, machinery, quality control testing laboratory, and hygienic personnel facilities.
   * Prescribes mandatory competent technical staff: At least one full-time registered Ayurvedic Practitioner (Vaidya / BAMS) or Graduate in Pharmacy (Ayurveda) / Chemist with 2+ years practical manufacturing experience.
4. **Schedule E1 (List of Poisonous Substances):**
   * Classifies potent botanical and mineral ingredients of Ayurvedic origin requiring statutory poison labelling disclosures, dosage warnings, and medical supervision notices:
     * *Aconitum ferox* / *Aconitum chasmanthum* (Vatsanabha)
     * *Cannabis sativa* (Bhang / Ganja)
     * *Datura metel* / *Datura stramonium* (Dhattura)
     * *Strychnos nux-vomica* (Kuchla)
     * *Semecarpus anacardium* (Bhallataka)
     * *Hyoscyamus niger* (Parasika Yavani)
     * Purified Heavy Metals (*Parada*, *Gandhaka*, *Hingula*, *Haratala*)
5. **First Schedule of Drugs & Cosmetics Act:**
   * Lists the 54 authoritative classical Ayurvedic treatises (e.g., *Charaka Samhita*, *Sushruta Samhita*, *Ashtanga Hridaya*, *Sharangadhara Samhita*, *Bhaishajya Ratnavali*, *Ayurvedic Formulary of India - AFI*, *Ayurvedic Pharmacopoeia of India - API*). Formulations matching these treatises qualify as **Classical Ayurvedic Medicines**.
6. **The Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954:**
   * Prohibits misleading advertisements and false claims regarding cures for 54 specified diseases (Schedule J), including cancer, diabetes, blindness, and sexual impotency.

---

## 2. Software Validation Rules Enforced by AyurSetu

* **Rule CMP-01 (Schedule E1 Disclosure):** If a product's formulation includes any ingredient in the Schedule E1 registry, the catalog editor MUST mandate a high-visibility warning box: *"Caution: To be taken under medical supervision only."*
* **Rule CMP-02 (Classical Text Reference):** Products claiming "Classical Ayurvedic Medicine" status MUST supply the exact authoritative treatise name, chapter, and verse citation from the First Schedule.
* **Rule CMP-03 (Prohibited Claims Scanner):** Catalog descriptions and label artworks are automatically scanned against the DMR Act restricted disease keyword dictionary. Any match immediately flags the product for moderator review.
* **Rule CMP-04 (Loan Licence Tripartite Verification):** Loan licence applications (Form 25E) require verification of the parent manufacturer's primary Form 25D licence copy and a certified manufacturing agreement.
