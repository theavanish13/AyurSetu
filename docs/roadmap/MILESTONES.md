# AyurSetu Engineering Milestones

This document groups the 17 development phases into 6 major release milestones.

---

## Milestone Summary

| Milestone | Code | Name | Included Phases | Primary Deliverables | Target Gate |
|---|---|---|---|---|---|
| **M1** | `REL-M1` | **Foundation, Auth & Tenant Isolation** | Phases 01, 02, 03, 04, 05, 06, 07 | Specifications, ERD, Prisma schema, NestJS base, Next.js 16 layouts, Auth, Organizations | Technical Baseline Verified |
| **M2** | `REL-M2` | **RBAC, Document Vault & Verification** | Phases 08, 10 | Permissions engine, Document management, Manufacturer & Distributor verification desk | Trust & Compliance Core Active |
| **M3** | `REL-M3` | **Regulatory Consultancy Platform** | Phase 09 | Service catalogue, dynamic forms, case tracking, consultant workspace, quotations | Regulatory Advisory Alpha |
| **M4** | `REL-M4` | **Product Catalogue & Marketplace** | Phases 11, 12 | Taxonomy, Brands, AYUSH Products, Variants, Inventory, Public Marketplace, Search, Cart | B2C Marketplace Beta |
| **M5** | `REL-M5` | **B2B Wholesale, RFQ & Commerce** | Phases 13, 14 | Wholesale pricing, RFQ engine, Quotations, Orders, GST Invoicing, Payments | B2B Commercial Launch |
| **M6** | `REL-M6` | **Admin Operations & Production Readiness** | Phases 15, 16, 17 | Admin desks, Audit logs, Full test suite, Nginx/SSL, Security audit, Deployment runbook | Production Release Ready |

---

## Detailed Milestone Descriptions

### Milestone 1: Foundation, Auth & Tenant Isolation (Phases 01 - 07)
* **Goal:** Establish a bulletproof development and data baseline.
* **Key Results:**
  * Complete PRD, SRS, and NFR documentation in `docs/requirements/`.
  * Unified Prisma schema and PostgreSQL migrations in `prisma/`.
  * User authentication with JWT access/refresh rotation and Google OAuth.
  * Organization onboarding and multi-tenant context switching via `X-Organization-Id`.
  * Shared design system in `@ayursetu/ui` with Tailwind CSS 4.

### Milestone 2: RBAC, Document Vault & Verification (Phases 08, 10)
* **Goal:** Enable AYUSH businesses to prove credentials and store compliance assets securely.
* **Key Results:**
  * Granular permission registry and resource ownership enforcement.
  * Centralized document upload pipeline with MIME validation and signed URLs.
  * Manufacturer and Distributor verification desk in `apps/admin`.
  * AYUSH Verified badge assignment and audit trail logging.

### Milestone 3: Regulatory Consultancy Platform (Phase 09)
* **Goal:** Provide end-to-end regulatory licensing and advisory services.
* **Key Results:**
  * Interactive catalog of 6 core AYUSH regulatory services.
  * Dynamic questionnaire engine with ingredient classification.
  * Case state machine (INTAKE -> IN_REVIEW -> DEFICIENCY -> APPROVED).
  * Consultant review workspace with split-screen document annotation.
  * Fee estimation, quotation acceptance, and milestone tracking.

### Milestone 4: Product Catalogue & Marketplace (Phases 11, 12)
* **Goal:** Launch the public AYUSH marketplace for verified Classical and Proprietary formulations.
* **Key Results:**
  * Hierarchical taxonomy and formulation attributes (botanical ingredients, classical text citations).
  * Product variant management (packaging, sizes, SKUs) and base stock tracking.
  * Product moderation approval desk in `apps/admin`.
  * High-performance public store with faceted search, PDP, cart, and customer accounts.

### Milestone 5: B2B Wholesale, RFQ & Commerce (Phases 13, 14)
* **Goal:** Enable bulk wholesale commerce and custom formulation procurement.
* **Key Results:**
  * Tiered volume pricing and MOQ enforcement for verified distributors.
  * RFQ broadcast, supplier quotation submission, and comparison matrix.
  * Purchase Order issuance and milestone-based production tracking.
  * Order checkout, payment ledger adapter, GST invoicing, and shipment tracking.

### Milestone 6: Admin Operations & Production Readiness (Phases 15 - 17)
* **Goal:** Equip operational staff and harden infrastructure for production deployment.
* **Key Results:**
  * Complete administrative governance desks, CMS, support desk, and audit log viewer.
  * 100% passing automated test suites (unit, integration, concurrency, security).
  * Production builds, bundle optimization, Nginx reverse proxy, and SSL hardening.
  * Automated backup, monitoring, and release sign-off checklist.
