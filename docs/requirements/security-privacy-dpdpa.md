# AyurSetu Security, Privacy & DPDPA Compliance Specifications

**Document ID:** `AYU-SEC-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Digital Personal Data Protection Act (DPDPA 2023) Compliance

As a Data Fiduciary operating in India, AyurSetu implements all provisions of the DPDPA 2023:

1. **Clear Consent Notices:** User registration and application submission mandate affirmative, unbundled consent checkboxes detailing exact processing purposes.
2. **Right to Access & Correction:** Users can inspect, correct, and download their personal data via the Customer Account and Organization Settings portals.
3. **Right to Erasure:** Users can request account deletion; upon approval, non-statutory records are anonymized within 30 days while statutory tax/order invoices are retained as required by Indian GST law.
4. **Data Protection Officer (DPO):** Designated compliance officer contact details exposed in the public privacy policy.

---

## 2. Indian Data Sovereignty & Hosting Policy

* **Geographic Boundary:** All production application servers, PostgreSQL databases, backup snapshots, and encrypted document storage buckets MUST be hosted exclusively within **Indian sovereign data centers** (e.g. AWS `ap-south-1` Mumbai / `ap-south-2` Hyderabad).
* **Zero Cross-Border Transfers:** Client proprietary formulations, manufacturing licenses, and customer identity documents are strictly prohibited from being routed or mirrored to foreign data centers.

---

## 3. Cryptographic & Application Security Standards

* **In Transit:** All HTTP traffic enforced over **TLS 1.3** with strict HTTP Strict Transport Security (HSTS) headers.
* **At Rest:** PostgreSQL database volumes and private document vaults encrypted using **AES-256-GCM**.
* **Password Hashing:** Passwords hashed using **Argon2id** (or `bcrypt` with minimum cost factor 12).
* **Token Architecture:** Dual-token rotation with 15-minute JWT access tokens and 7-day secure `HttpOnly`, `SameSite=Lax` refresh tokens.
* **OWASP ASVS Level 2 Verification:** Protection against SQL injection via Prisma parameterized queries, XSS prevention via React HTML escaping, and rate-limiting against brute force attacks.
