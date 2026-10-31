# AyurSetu Global Task Tracker

**Total Tasks:** 181  
**Status Legend:** `BACKLOG` | `READY` | `IN_PROGRESS` | `BLOCKED` | `IN_REVIEW` | `TESTING` | `COMPLETED`  

---

| Task ID | Task Title | Phase | Priority | Status | Primary Area | Dependencies |
|---|---|---|---|---|---|---|
| **AYU-REQ-001** | PRD – Platform Vision, User Personas & Strategic Objectives | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | Stakeholder alignment and project initiation |
| **AYU-REQ-002** | PRD – Regulatory Consultancy Platform Domain | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-001 |
| **AYU-REQ-003** | PRD – B2B & B2C Marketplace Platform Domain | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-001 |
| **AYU-REQ-004** | PRD – Admin & Operations Governance Domain | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-002, AYU-REQ-003 |
| **AYU-REQ-005** | SRS – System Boundaries, Context Diagrams & External Interfaces | Phase 01 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-REQ-001, AYU-REQ-002, AYU-REQ-003, AYU-REQ-004 |
| **AYU-REQ-006** | SRS – Data Flow & Information Architecture | Phase 01 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-REQ-005 |
| **AYU-REQ-007** | Project Scope Definition & In-Scope / Out-of-Scope Demarcation | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-001 |
| **AYU-REQ-008** | Functional Requirements – Regulatory Consultancy Domain | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-002 |
| **AYU-REQ-009** | Functional Requirements – Marketplace & Commerce Domain | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-003 |
| **AYU-REQ-010** | Functional Requirements – Admin & Cross-Cutting Domain | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-004 |
| **AYU-REQ-011** | Non-Functional Requirements – Performance, Scalability & Availability | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-005 |
| **AYU-REQ-012** | Statutory AYUSH Regulatory Compliance Specifications | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-002, AYU-REQ-003 |
| **AYU-REQ-013** | Security, Privacy & DPDPA Compliance Specifications | Phase 01 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-005 |
| **AYU-REQ-014** | MVP Scope Definition & Release Gate Criteria | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-007, AYU-REQ-008, AYU-REQ-009, AYU-REQ-010 |
| **AYU-REQ-015** | Feature Dependency & Inter-Domain Matrix | Phase 01 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-REQ-008, AYU-REQ-009, AYU-REQ-010 |
| **AYU-REQ-016** | Requirements Traceability Matrix (RTM) & Acceptance Verification | Phase 01 | `MEDIUM` | `COMPLETED` | DOCUMENTATION | AYU-REQ-008, AYU-REQ-009, AYU-REQ-010, AYU-REQ-011 |
| **AYU-ROLE-001** | Stakeholder Identification & User Archetype Personas | Phase 02 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-REQ-001, AYU-REQ-002, AYU-REQ-003 |
| **AYU-ROLE-002** | Platform-Level Administrative Roles Definition | Phase 02 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-001 |
| **AYU-ROLE-003** | Organization-Level Multi-Tenant Roles Definition | Phase 02 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-001 |
| **AYU-ROLE-004** | Atomic Permission Registry Specification | Phase 02 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-002, AYU-ROLE-003 |
| **AYU-ROLE-005** | Role-Permission Mapping Matrix & Access Control Policy | Phase 02 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-004 |
| **AYU-ROLE-006** | Resource Ownership Rules & Tenant Isolation Architecture | Phase 02 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-003, AYU-ROLE-005 |
| **AYU-ROLE-007** | User Registration, Verification & Authentication Journeys | Phase 02 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-001, AYU-ROLE-006 |
| **AYU-ROLE-008** | Organization Onboarding Journeys (5-Step Wizard & Verification Levels) | Phase 02 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-007 |
| **AYU-ROLE-009** | Credential Verification & Badging Journeys | Phase 02 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-008 |
| **AYU-ROLE-010** | Regulatory Consultancy & Advisory Journeys (10-Stage Lifecycle) | Phase 02 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-006, AYU-ROLE-008 |
| **AYU-ROLE-011** | B2C Retail Discovery, Comparison & Checkout Journeys | Phase 02 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-001 |
| **AYU-ROLE-012** | B2B Wholesale Catalogue, RFQ & Purchase Order Journeys | Phase 02 | `CRITICAL` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-003, AYU-ROLE-009 |
| **AYU-ROLE-013** | Admin Operations, Product Moderation & Governance Journeys | Phase 02 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-002 |
| **AYU-ROLE-014** | Edge Cases, Failures, Revocations & Exception Recovery Journeys | Phase 02 | `HIGH` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-007, AYU-ROLE-010, AYU-ROLE-012 |
| **AYU-ROLE-015** | Access Control Evaluation Engine Design & Token Claim Schema | Phase 02 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ROLE-004, AYU-ROLE-005, AYU-ROLE-006 |
| **AYU-ROLE-016** | User Journey Verification Runbook & Acceptance Criteria | Phase 02 | `MEDIUM` | `COMPLETED` | DOCUMENTATION | AYU-ROLE-007, AYU-ROLE-010, AYU-ROLE-011, AYU-ROLE-012 |
| **AYU-ARCH-001** | High-Level Design (HLD) & System Topology | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-REQ-002, AYU-ROLE-006 |
| **AYU-ARCH-002** | Low-Level Design (LLD) & Service Interactions | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-003** | Modular Monolith Architecture & Boundaries | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-002 |
| **AYU-ARCH-004** | Public Web Frontend (Next.js 16) Architecture | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-005** | Admin Dashboard (Next.js 16) Architecture | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-006** | NestJS Modular Backend Architecture | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-002 |
| **AYU-ARCH-007** | Authentication & Identity Architecture | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-001, AYU-ROLE-007 |
| **AYU-ARCH-008** | Authorization & Policy Enforcement Architecture | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-007, AYU-ROLE-004 |
| **AYU-ARCH-009** | Data Storage & Caching Architecture | Phase 03 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-006 |
| **AYU-ARCH-010** | Event-Driven Architecture & Message Queues | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-009 |
| **AYU-ARCH-011** | File Storage & Media Processing Architecture | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-006 |
| **AYU-ARCH-012** | Observability, Telemetry & Audit Architecture | Phase 03 | `HIGH` | `COMPLETED` | ARCHITECTURE | AYU-ARCH-006 |
| **AYU-DB-001** | Domain Entity Identification & Data Dictionary | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-REQ-004, AYU-ARCH-001 |
| **AYU-DB-002** | Conceptual & Logical Entity-Relationship Diagram (ERD) | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-001 |
| **AYU-DB-003** | Identity, Authentication & Tenancy Prisma Models | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-002 |
| **AYU-DB-004** | Regulatory Consultancy & Document Vault Prisma Models | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-003 |
| **AYU-DB-005** | Product Catalogue, Formulation & Inventory Prisma Models | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-003 |
| **AYU-DB-006** | B2B Wholesale Pricing, RFQ & Procurement Prisma Models | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-005 |
| **AYU-DB-007** | Orders, Commerce, Escrow & Payment Prisma Models | Phase 04 | `CRITICAL` | `COMPLETED` | DATABASE | AYU-DB-005, AYU-DB-006 |
| **AYU-DB-008** | Database Constraints, Check Enums & Referential Integrity | Phase 04 | `HIGH` | `COMPLETED` | DATABASE | AYU-DB-007 |
| **AYU-DB-009** | High-Performance Indexes & Full-Text Search | Phase 04 | `HIGH` | `COMPLETED` | DATABASE | AYU-DB-008 |
| **AYU-DB-010** | Comprehensive Database Seeding Engine | Phase 04 | `HIGH` | `COMPLETED` | DATABASE | AYU-DB-009 |
| **AYU-DB-011** | Prisma Migrations & CI/CD Pipeline Integration | Phase 04 | `HIGH` | `COMPLETED` | DATABASE | AYU-DB-010 |
| **AYU-BE-001** | NestJS Modular Monolith Scaffolding & Module Topology | Phase 05 | `CRITICAL` | `COMPLETED` | BACKEND | AYU-ARCH-006 |
| **AYU-BE-002** | Centralized Configuration & Environment Validation | Phase 05 | `CRITICAL` | `COMPLETED` | BACKEND | AYU-BE-001 |
| **AYU-BE-003** | Prisma Service, Repository Pattern & Transaction Manager | Phase 05 | `CRITICAL` | `COMPLETED` | BACKEND | AYU-DB-003, AYU-BE-001 |
| **AYU-BE-004** | Standardized Error Handling & Global Exception Filter | Phase 05 | `CRITICAL` | `COMPLETED` | ARCHITECTURE | AYU-BE-001 |
| **AYU-BE-005** | Request Validation Pipeline & DTO Transformer | Phase 05 | `CRITICAL` | `COMPLETED` | BACKEND | AYU-BE-004 |
| **AYU-BE-006** | Response Serialization & Standard Envelope Interceptor | Phase 05 | `HIGH` | `COMPLETED` | BACKEND | AYU-BE-004 |
| **AYU-BE-007** | Secure File Storage & Presigned URL Gateway | Phase 05 | `HIGH` | `COMPLETED` | BACKEND | AYU-ARCH-011, AYU-BE-001 |
| **AYU-BE-008** | Background Job Queues & Worker Service (BullMQ) | Phase 05 | `HIGH` | `COMPLETED` | BACKEND | AYU-ARCH-010, AYU-BE-001 |
| **AYU-BE-009** | Multi-Channel Notification Service (Email, SMS, WhatsApp) | Phase 05 | `HIGH` | `COMPLETED` | BACKEND | AYU-BE-008 |
| **AYU-BE-010** | Forensic Audit Logging Interceptor & Service | Phase 05 | `HIGH` | `COMPLETED` | BACKEND | AYU-BE-003, AYU-BE-004 |
| **AYU-BE-011** | OpenAPI (Swagger) Documentation & API Contract Generator | Phase 05 | `MEDIUM` | `COMPLETED` | BACKEND | AYU-BE-001, AYU-BE-005 |
| **AYU-FE-001** | Next.js 16 Web Application Setup & Layout Structure | Phase 06 | `CRITICAL` | `COMPLETED` | FRONTEND | AYU-ARCH-004 |
| **AYU-FE-002** | Next.js 16 Admin Dashboard Setup & Navigation | Phase 06 | `CRITICAL` | `COMPLETED` | FRONTEND | AYU-ARCH-005 |
| **AYU-FE-003** | Tailwind CSS 4 Design Tokens & Authentic Ayurvedic Theme | Phase 06 | `CRITICAL` | `COMPLETED` | FRONTEND | AYU-FE-001, AYU-FE-002 |
| **AYU-FE-004** | shadcn/ui Component Library Setup & Custom Primitives | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-003 |
| **AYU-FE-005** | Shared UI Package (@ayursetu/ui) Architecture | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-004 |
| **AYU-FE-006** | Centralized API Client & Axios Interceptor Pipeline | Phase 06 | `CRITICAL` | `COMPLETED` | FRONTEND | AYU-BE-004, AYU-FE-001 |
| **AYU-FE-007** | TanStack Query Data Fetching & Caching Strategy | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-006 |
| **AYU-FE-008** | Client State Management Architecture (Zustand Stores) | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-001 |
| **AYU-FE-009** | Form Handling & Zod Validation Pattern | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-004 |
| **AYU-FE-010** | Responsive Design, Breakpoints & Accessibility (a11y) | Phase 06 | `HIGH` | `COMPLETED` | FRONTEND | AYU-FE-003, AYU-FE-004 |
| **AYU-FE-011** | Error Boundaries, Loading States & Skeleton Screens | Phase 06 | `MEDIUM` | `COMPLETED` | FRONTEND | AYU-FE-001, AYU-FE-002 |
| **AYU-AUTH-001** | User Registration & Password Hashing Service | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-003, AYU-BE-001 |
| **AYU-AUTH-002** | Local Authentication & Dual-Token JWT Issuance | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-001 |
| **AYU-AUTH-003** | SMS/Email OTP Verification Service | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-001, AYU-BE-009 |
| **AYU-AUTH-004** | Google OAuth 2.0 Social Login & Account Linking | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-002 |
| **AYU-AUTH-005** | Silent Token Refresh & Family-Based Revocation | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-002 |
| **AYU-AUTH-006** | Password Reset & Account Recovery Flow | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-001, AYU-BE-009 |
| **AYU-AUTH-007** | Multi-Tenant Organization Management Service | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-003, AYU-AUTH-002 |
| **AYU-AUTH-008** | Organization Member Invitation & Onboarding | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-007 |
| **AYU-AUTH-009** | Frontend Authentication State & Route Guards | Phase 07 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-FE-008, AYU-AUTH-002 |
| **AYU-AUTH-010** | Auth & Tenancy Integration Testing Suite | Phase 07 | `HIGH` | `BACKLOG` | TESTING | AYU-AUTH-009 |
| **AYU-VRF-001** | Platform Roles & Permission Guard Pipeline | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ARCH-008, AYU-AUTH-002 |
| **AYU-VRF-002** | Organization Tenant Guard & Context Injection | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-VRF-001, AYU-AUTH-007 |
| **AYU-VRF-003** | ABAC Resource Ownership Interceptor | Phase 08 | `HIGH` | `BACKLOG` | BACKEND | AYU-VRF-002 |
| **AYU-VRF-004** | 4-Level Progressive Verification State Engine | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-007, AYU-VRF-001 |
| **AYU-VRF-005** | 5-Step Seller Registration Wizard UI | Phase 08 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-FE-009, AYU-VRF-004 |
| **AYU-VRF-006** | Admin Split-Screen Verification Desk UI | Phase 08 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-002, AYU-VRF-004 |
| **AYU-VRF-007** | Public Verified Seller Badge Engine & Expiry Revocation | Phase 08 | `HIGH` | `BACKLOG` | FRONTEND | AYU-VRF-004, AYU-BE-008 |
| **AYU-VRF-008** | Verification & RBAC E2E Testing Suite | Phase 08 | `HIGH` | `BACKLOG` | TESTING | AYU-VRF-001, AYU-VRF-006 |
| **AYU-REG-001** | 6 Core Regulatory Services Catalog | Phase 09 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-DB-004, AYU-BE-001 |
| **AYU-REG-002** | Dynamic Fee Estimator & Cost Calculation Engine | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-001 |
| **AYU-REG-003** | 4-Question Interactive Classification Checker | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-001 |
| **AYU-REG-004** | Regulatory Application Intake & Questionnaire Flow | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-REG-001, AYU-DOC-002 |
| **AYU-REG-005** | 10-Stage Regulatory Case State Machine | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-REG-004, AYU-DB-004 |
| **AYU-REG-006** | Consultant Workload Balancing & Assignment Service | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-005 |
| **AYU-REG-007** | Quotation Generation & Milestone Payment Processing | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-005, AYU-ORD-002 |
| **AYU-REG-008** | Statutory Dossier Preparation & Review Pipeline | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-005, AYU-DOC-002 |
| **AYU-REG-009** | Statutory Query Requisition & Resolution Workflow | Phase 09 | `HIGH` | `BACKLOG` | FRONTEND | AYU-REG-008 |
| **AYU-REG-010** | Client Regulatory Dashboard & Milestone Tracker UI | Phase 09 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-REG-005, AYU-FE-001 |
| **AYU-REG-011** | Consultant Case Management Desk UI | Phase 09 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-REG-005, AYU-FE-002 |
| **AYU-REG-012** | Regulatory State Machine E2E Testing Suite | Phase 09 | `HIGH` | `BACKLOG` | TESTING | AYU-REG-005, AYU-REG-010 |
| **AYU-DOC-001** | Document Vault Model & Metadata Schema | Phase 10 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-004, AYU-BE-001 |
| **AYU-DOC-002** | S3/R2 Presigned Upload & Download Engine | Phase 10 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-BE-007, AYU-DOC-001 |
| **AYU-DOC-003** | Document Versioning & Audit History | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-001 |
| **AYU-DOC-004** | In-Browser Secure PDF Previewer | Phase 10 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-004, AYU-DOC-002 |
| **AYU-DOC-005** | Deficiency Annotation & Rejection Workflow | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-003, AYU-BE-009 |
| **AYU-DOC-006** | Client Document Vault UI | Phase 10 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-001, AYU-DOC-002 |
| **AYU-DOC-007** | Admin Document Audit Desk UI | Phase 10 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-002, AYU-DOC-004 |
| **AYU-DOC-008** | Document Vault Security & Encryption Hardening | Phase 10 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DOC-002 |
| **AYU-CAT-001** | 8-Category Ayurvedic Product Taxonomy & Classical Citations | Phase 11 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-DB-005, AYU-BE-001 |
| **AYU-CAT-002** | Product SKU, Variant & Formulation Schema | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-CAT-001 |
| **AYU-CAT-003** | Schedule E1 Poison Ingredient Automated Check Engine | Phase 11 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-CAT-002 |
| **AYU-CAT-004** | Batch Certificate of Analysis (COA) Management | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-CAT-002, AYU-DOC-002 |
| **AYU-CAT-005** | Seller Product Creation & Listing Wizard UI | Phase 11 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-FE-009, AYU-CAT-003 |
| **AYU-CAT-006** | Admin Product Moderation Queue & Claims Review UI | Phase 11 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-FE-002, AYU-CAT-003 |
| **AYU-CAT-007** | Inventory Tracking & Multi-Warehouse Stock Management | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-CAT-002 |
| **AYU-CAT-008** | Product Search Indexing & Meilisearch Integration | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-CAT-002, AYU-DB-009 |
| **AYU-CAT-009** | Product Moderation & Safety E2E Testing Suite | Phase 11 | `HIGH` | `BACKLOG` | TESTING | AYU-CAT-003, AYU-CAT-006 |
| **AYU-MKT-001** | Product Discovery, Faceted Filtering & Search UI | Phase 12 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-CAT-008, AYU-FE-001 |
| **AYU-MKT-002** | Product Detail Page (PDP) with Classical Citations & Latin Binomials | Phase 12 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-CAT-002, AYU-CAT-003, AYU-CAT-004 |
| **AYU-MKT-003** | Interactive 3-Way Product Comparison Matrix | Phase 12 | `HIGH` | `BACKLOG` | FRONTEND | AYU-MKT-002, AYU-FE-008 |
| **AYU-MKT-004** | Shopping Cart Service & 15-Minute Redis Inventory Reservation Lock | Phase 12 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-007, AYU-ARCH-009 |
| **AYU-MKT-005** | Wishlist & Saved Items Management | Phase 12 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-MKT-002 |
| **AYU-MKT-006** | Checkout Flow & Pincode Serviceability Check | Phase 12 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-MKT-004, AYU-ORD-001 |
| **AYU-MKT-007** | 5-Stage Order Tracking UI & Notifications | Phase 12 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-ORD-001, AYU-FE-001 |
| **AYU-MKT-008** | Verified Customer Reviews & Magic Remedies Statutory Filter | Phase 12 | `HIGH` | `BACKLOG` | BACKEND | AYU-MKT-002, AYU-ORD-001 |
| **AYU-MKT-009** | Marketplace E2E User Journey Testing Suite | Phase 12 | `HIGH` | `BACKLOG` | TESTING | AYU-MKT-001, AYU-MKT-007 |
| **AYU-B2B-001** | Wholesale Catalog Gating & Verification Check | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-VRF-004, AYU-BE-001 |
| **AYU-B2B-002** | Tiered Wholesale Pricing & 5x MOQ 8% Volume Discount Engine | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-B2B-001, AYU-CAT-002 |
| **AYU-B2B-003** | Multi-Item RFQ Builder (st.quote) Tray & Tender Submission | Phase 13 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-B2B-002, AYU-FE-008 |
| **AYU-B2B-004** | RFQ Broadcast & Targeted Supplier Routing Service | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-003, AYU-BE-009 |
| **AYU-B2B-005** | Manufacturer Bidding & Quotation Submission Desk UI | Phase 13 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-B2B-004, AYU-FE-002 |
| **AYU-B2B-006** | Side-by-Side Supplier Quotation Comparison Matrix | Phase 13 | `HIGH` | `BACKLOG` | FRONTEND | AYU-B2B-005 |
| **AYU-B2B-007** | Purchase Order (PO) Generation & Digital Acceptance | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-006 |
| **AYU-B2B-008** | B2B Production & Dispatch Milestones Tracking | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-007 |
| **AYU-B2B-009** | B2B Wholesale & RFQ E2E Integration Testing Suite | Phase 13 | `HIGH` | `BACKLOG` | TESTING | AYU-B2B-001, AYU-B2B-007 |
| **AYU-ORD-001** | Order State Machine & Fulfillment Lifecycle Service | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-007, AYU-BE-001 |
| **AYU-ORD-002** | Razorpay Payment Gateway Integration & Signature Verification | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-003** | Payment Webhook Failure & BullMQ Cron Reconciliation | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-002, AYU-BE-008 |
| **AYU-ORD-004** | Escrow Holding & Milestone Release Engine | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-002, AYU-B2B-008 |
| **AYU-ORD-005** | Seller Payout Calculation & T+3 Settlement Engine | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-001, AYU-BE-008 |
| **AYU-ORD-006** | Automated GST Invoicing & Tax Breakdown Engine | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-007** | Returns, Refunds & Cancellation Service | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-001, AYU-ORD-002 |
| **AYU-ORD-008** | Shipping & Logistics Courier Integration (Shiprocket / Delhivery) | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-009** | Order & Commerce E2E Integration Testing Suite | Phase 14 | `HIGH` | `BACKLOG` | TESTING | AYU-ORD-001, AYU-ORD-008 |
| **AYU-ADM-001** | Admin Executive KPI Dashboard & Operations Metrics | Phase 15 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-FE-002, AYU-BE-001 |
| **AYU-ADM-002** | User & Organization Management Console UI | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-AUTH-007, AYU-FE-002 |
| **AYU-ADM-003** | Platform Fee Configuration & Commission Rate Management | Phase 15 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-005, AYU-FE-002 |
| **AYU-ADM-004** | Regulatory Case Oversight & Consultant Workload Management UI | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-REG-005, AYU-REG-006 |
| **AYU-ADM-005** | Product Moderation & Compliance Desk UI | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-CAT-003, AYU-CAT-006 |
| **AYU-ADM-006** | Seller Verification Queue & Entity Review Desk UI | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-VRF-004, AYU-VRF-006 |
| **AYU-ADM-007** | Order Dispute Arbitration & Mediation Workflow | Phase 15 | `HIGH` | `BACKLOG` | FRONTEND | AYU-ORD-007 |
| **AYU-ADM-008** | Financial Ledger & Payout Approval Desk | Phase 15 | `HIGH` | `BACKLOG` | FRONTEND | AYU-ORD-005 |
| **AYU-ADM-009** | CMS, Knowledge Base & Classical Pharmacopeia Management | Phase 15 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-FE-002 |
| **AYU-ADM-010** | Immutable Audit Log Explorer UI | Phase 15 | `HIGH` | `BACKLOG` | FRONTEND | AYU-BE-010, AYU-FE-002 |
| **AYU-ADM-011** | System Health, Queues & Error Monitoring UI | Phase 15 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-BE-008, AYU-ARCH-012 |
| **AYU-ADM-012** | Admin Operations E2E Test Suite | Phase 15 | `HIGH` | `BACKLOG` | TESTING | AYU-ADM-001, AYU-ADM-010 |
| **AYU-TST-001** | NestJS Unit & RBAC Guard Test Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-VRF-001, AYU-BE-001 |
| **AYU-TST-002** | Multi-Tenant API Supertest Integration Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-TST-001, AYU-DB-003 |
| **AYU-TST-003** | Playwright Multi-Persona Browser Journey Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-FE-001, AYU-FE-002 |
| **AYU-TST-004** | High-Concurrency Load Testing (k6 / Artillery) | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-MKT-004, AYU-ORD-001 |
| **AYU-TST-005** | Security Hardening, OWASP Top 10 & DPDPA Penetration Test | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-ARCH-007, AYU-BE-005 |
| **AYU-TST-006** | Cross-Browser & Device Responsiveness Testing | Phase 16 | `MEDIUM` | `BACKLOG` | TESTING | AYU-FE-010 |
| **AYU-TST-007** | Database Failover & Connection Pool Stress Testing | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-DB-008, AYU-BE-003 |
| **AYU-TST-008** | Chaos Engineering & Dropped Webhook Recovery Verification | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-ORD-003, AYU-BE-008 |
| **AYU-TST-009** | Production Readiness Sign-Off Matrix | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-TST-001, AYU-TST-005 |
| **AYU-DEP-001** | Production Multi-Stage Dockerfile Builds (Web, Admin, API) | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-TST-009 |
| **AYU-DEP-002** | Docker Compose Production Orchestration & Nginx Reverse Proxy | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-DEP-001 |
| **AYU-DEP-003** | Automated Database Migration & Production Seeding | Phase 17 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DEP-002, AYU-DB-011 |
| **AYU-DEP-004** | SSL/TLS Certificate Provisioning & Security Headers | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-002 |
| **AYU-DEP-005** | Prometheus Metrics, Health Checks & Sentry Error Tracking | Phase 17 | `HIGH` | `BACKLOG` | BACKEND | AYU-DEP-002, AYU-ARCH-012 |
| **AYU-DEP-006** | Automated PostgreSQL Backup & Disaster Recovery Runbook | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-002 |
| **AYU-DEP-007** | CI/CD GitHub Actions Build, Test & Lint Pipeline | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-001 |
| **AYU-DEP-008** | Operational Runbooks & Incident Response Playbook | Phase 17 | `HIGH` | `BACKLOG` | DOCUMENTATION | AYU-DEP-002, AYU-DEP-006 |
| **AYU-DEP-009** | Final Acceptance Handover & Architecture Sign-Off | Phase 17 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-DEP-001, AYU-DEP-008 |
