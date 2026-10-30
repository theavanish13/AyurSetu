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
| **AYU-ARCH-001** | High-Level Design (HLD) & System Topology | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-REQ-002, AYU-ROLE-006 |
| **AYU-ARCH-002** | Low-Level Design (LLD) & Service Interactions | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-003** | Modular Monolith Architecture & Boundaries | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-002 |
| **AYU-ARCH-004** | Public Web Frontend (Next.js 16) Architecture | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-005** | Admin Dashboard (Next.js 16) Architecture | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-006** | NestJS Modular Backend Architecture | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-002 |
| **AYU-ARCH-007** | Authentication & Identity Architecture | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-001, AYU-ROLE-007 |
| **AYU-ARCH-008** | Authorization & Policy Enforcement Architecture | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-007, AYU-ROLE-004 |
| **AYU-ARCH-009** | Multi-Tenant Data Isolation Strategy | Phase 03 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-008, AYU-ROLE-006 |
| **AYU-ARCH-010** | Shared Monorepo Packages Architecture | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-001 |
| **AYU-ARCH-011** | Centralized Error Handling & Logging Architecture | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-006 |
| **AYU-ARCH-012** | Database Transaction Management Strategy | Phase 03 | `HIGH` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-002, AYU-ARCH-009 |
| **AYU-DB-001** | Domain Entity Identification & Data Dictionary | Phase 04 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-REQ-004, AYU-ARCH-001 |
| **AYU-DB-002** | Conceptual & Logical Entity-Relationship Diagram (ERD) | Phase 04 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-DB-001 |
| **AYU-DB-003** | Primary Keys, Foreign Keys & Referential Integrity | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-002 |
| **AYU-DB-004** | Performance Indexing & Query Optimization Strategy | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-002 |
| **AYU-DB-005** | Enum Registry & Value Constraint Types | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-001 |
| **AYU-DB-006** | Database Normalization & Data Integrity Rules | Phase 04 | `MEDIUM` | `BACKLOG` | DATABASE | AYU-DB-002 |
| **AYU-DB-007** | Soft-Deletion & Temporal Audit Trail Strategy | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-001 |
| **AYU-DB-008** | Transaction Isolation & Concurrency Control | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-ARCH-012 |
| **AYU-DB-009** | Comprehensive Prisma Schema Implementation | Phase 04 | `CRITICAL` | `BACKLOG` | DATABASE | AYU-DB-001, AYU-DB-002, AYU-DB-003, AYU-DB-004, AYU-DB-005 |
| **AYU-DB-010** | Migration Pipeline & Verification Strategy | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-009 |
| **AYU-DB-011** | Database Seeding & Mock Factory Architecture | Phase 04 | `HIGH` | `BACKLOG` | DATABASE | AYU-DB-010 |
| **AYU-API-001** | Backend Module Boundaries & Dependency Graph | Phase 05 | `CRITICAL` | `BACKLOG` | ARCHITECTURE | AYU-ARCH-002, AYU-ARCH-006 |
| **AYU-API-002** | Controller & Service Engineering Standards | Phase 05 | `HIGH` | `BACKLOG` | BACKEND | AYU-API-001 |
| **AYU-API-003** | DTO Validation Pipeline & Class-Validator Standards | Phase 05 | `HIGH` | `BACKLOG` | BACKEND | AYU-API-002 |
| **AYU-API-004** | Repository & Prisma Data Access Conventions | Phase 05 | `HIGH` | `BACKLOG` | BACKEND | AYU-DB-009 |
| **AYU-API-005** | RESTful URI Conventions & Versioning Strategy | Phase 05 | `HIGH` | `BACKLOG` | BACKEND | AYU-API-001 |
| **AYU-API-006** | Standard Request, Response & Pagination Envelopes | Phase 05 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-API-002 |
| **AYU-API-007** | Query Filtering, Searching & Multi-Sort Conventions | Phase 05 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-API-006 |
| **AYU-API-008** | Global Exception Filter & HTTP Status Mappings | Phase 05 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-API-002 |
| **AYU-API-009** | API Authentication & JWT Extraction Pipeline | Phase 05 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ARCH-007 |
| **AYU-API-010** | API Authorization Guards & Policy Decorators | Phase 05 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-API-009, AYU-ROLE-005 |
| **AYU-API-011** | OpenAPI 3.0 / Swagger Documentation Standards | Phase 05 | `HIGH` | `BACKLOG` | BACKEND | AYU-API-002, AYU-API-006 |
| **AYU-FE-001** | Public Web Route Hierarchy & App Router Layouts | Phase 06 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-ARCH-004 |
| **AYU-FE-002** | Admin Dashboard Route Hierarchy & App Router Layouts | Phase 06 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-ARCH-005 |
| **AYU-FE-003** | Feature-Based Component Organization Standards | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-001, AYU-FE-002 |
| **AYU-FE-004** | Tailwind CSS 4 Design Tokens & Color Palettes | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-ARCH-004 |
| **AYU-FE-005** | Form Infrastructure & Zod Validation Engine | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-004 |
| **AYU-FE-006** | Reusable Data Table & Filter System | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-004 |
| **AYU-FE-007** | Modal, Dialog & Slide-Over Drawer Infrastructure | Phase 06 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-FE-004 |
| **AYU-FE-008** | API Client, React Query & Server State Management | Phase 06 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-API-006, AYU-ARCH-007 |
| **AYU-FE-009** | UI Feedback, Loading Skeletons & Error Boundaries | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-004 |
| **AYU-FE-010** | Shared UI Component Library in @ayursetu/ui | Phase 06 | `HIGH` | `BACKLOG` | FRONTEND | AYU-FE-004 |
| **AYU-FE-011** | Responsive Design, Mobile Optimization & Accessibility | Phase 06 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-FE-010 |
| **AYU-AUTH-001** | User Registration & Account Creation | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-009, AYU-ARCH-007, AYU-FE-005 |
| **AYU-AUTH-002** | Local User Authentication & Login Pipeline | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-001 |
| **AYU-AUTH-003** | User Logout & Session Revocation | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-002 |
| **AYU-AUTH-004** | JWT Access & Refresh Token Management | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-002 |
| **AYU-AUTH-005** | Google OAuth 2.0 & Account Linking | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-002 |
| **AYU-AUTH-006** | Email Verification & Password Recovery | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-001 |
| **AYU-AUTH-007** | Organization Creation & Profile Setup | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-001, AYU-DB-009 |
| **AYU-AUTH-008** | Organization Memberships & Role Assignment | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-007 |
| **AYU-AUTH-009** | Organization Member Invitations & Acceptance Flow | Phase 07 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-008 |
| **AYU-AUTH-010** | Multi-Tenant Organization Context Switching | Phase 07 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-008, AYU-FE-008 |
| **AYU-RBAC-001** | Granular Permission Registry & Dynamic Evaluation | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ROLE-004, AYU-AUTH-008 |
| **AYU-RBAC-002** | Authentication & Organization Guards | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-RBAC-001, AYU-API-010 |
| **AYU-RBAC-003** | Resource Ownership Verification Engine | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-RBAC-002, AYU-ROLE-006 |
| **AYU-RBAC-004** | Manufacturer Onboarding & Verification Submission | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-AUTH-007, AYU-RBAC-002 |
| **AYU-RBAC-005** | Brand Owner Onboarding & Verification Submission | Phase 08 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-007 |
| **AYU-RBAC-006** | Distributor Onboarding & Verification Submission | Phase 08 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-007 |
| **AYU-RBAC-007** | Admin Verification Review, Approval & Badging Desk | Phase 08 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-RBAC-004, AYU-RBAC-005, AYU-RBAC-006, AYU-FE-006 |
| **AYU-RBAC-008** | Document Resubmission & Verification Audit History | Phase 08 | `HIGH` | `BACKLOG` | BACKEND | AYU-RBAC-007 |
| **AYU-REG-001** | Regulatory Service Catalogue & Pricing | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-009, AYU-RBAC-001 |
| **AYU-REG-002** | Dynamic Service Form & Requirement Configuration | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-001 |
| **AYU-REG-003** | Service Application Submission Workflow | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-REG-002, AYU-AUTH-007 |
| **AYU-REG-004** | AYUSH Product Classification Engine | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-003 |
| **AYU-REG-005** | GMP & Compliance Checklist System | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-001 |
| **AYU-REG-006** | Regulatory Case Management Lifecycle | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-REG-003 |
| **AYU-REG-007** | Consultant Assignment & Workload Distribution | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-006, AYU-RBAC-007 |
| **AYU-REG-008** | Regulatory Quotations & Fee Estimation Engine | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-006 |
| **AYU-REG-009** | Client Quotation Acceptance & Milestone Payment | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-008 |
| **AYU-REG-010** | Case Activity Stream, Timeline & Milestone Tracking | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-006 |
| **AYU-REG-011** | Consultant Case Review Workspace & Defect Tagging | Phase 09 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-REG-007, AYU-REG-010 |
| **AYU-REG-012** | Client Regulatory Self-Service Dashboard | Phase 09 | `HIGH` | `BACKLOG` | BACKEND | AYU-REG-006, AYU-REG-010 |
| **AYU-DOC-001** | Secure Document Upload Pipeline & Type Validation | Phase 10 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-009, AYU-AUTH-002 |
| **AYU-DOC-002** | Document Metadata, Tagging & Categorization | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-001 |
| **AYU-DOC-003** | Multi-Tenant Document Ownership & Isolation | Phase 10 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DOC-002, AYU-RBAC-003 |
| **AYU-DOC-004** | Document Access Control & Pre-signed URL Security | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-003 |
| **AYU-DOC-005** | Document Verification & Compliance Review Actions | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-002, AYU-RBAC-007 |
| **AYU-DOC-006** | Document Versioning & Change Audit Log | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-005 |
| **AYU-DOC-007** | In-App Document Preview & Annotation Viewer | Phase 10 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-DOC-004 |
| **AYU-DOC-008** | Expiry Tracking, Automated Renewal Alerts & Reminders | Phase 10 | `HIGH` | `BACKLOG` | BACKEND | AYU-DOC-002 |
| **AYU-PROD-001** | Category & Subcategory Taxonomy Management | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-009 |
| **AYU-PROD-002** | Brand Registration & Manufacturer Authorization | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-PROD-001, AYU-RBAC-007 |
| **AYU-PROD-003** | Product Creation & AYUSH Formulation Attributes | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-PROD-002 |
| **AYU-PROD-004** | Product Variants (SKU, Packaging, Size, Batch) | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-PROD-003 |
| **AYU-PROD-005** | Product Media Gallery & Certificate Association | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-PROD-004, AYU-DOC-001 |
| **AYU-PROD-006** | Product Classification & Compliance Pre-Check | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-PROD-003 |
| **AYU-PROD-007** | Product Moderation & Compliance Approval Desk | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-PROD-005, AYU-RBAC-007 |
| **AYU-PROD-008** | Product Publishing, Archival & Deprecation Lifecycle | Phase 11 | `HIGH` | `BACKLOG` | BACKEND | AYU-PROD-007 |
| **AYU-PROD-009** | Base Inventory Foundation & Stock Allocation | Phase 11 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-PROD-004 |
| **AYU-MKT-001** | Marketplace Homepage & Hero Discovery | Phase 12 | `HIGH` | `BACKLOG` | BACKEND | AYU-PROD-008, AYU-FE-001 |
| **AYU-MKT-002** | Category Navigation & Hierarchical Browsing | Phase 12 | `HIGH` | `BACKLOG` | FRONTEND | AYU-MKT-001, AYU-PROD-001 |
| **AYU-MKT-003** | Faceted Search, Multi-Filter & Attribute Sorting | Phase 12 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-MKT-002 |
| **AYU-MKT-004** | Product Detail Page (PDP) & Ayurvedic Dosage Guide | Phase 12 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-MKT-003, AYU-PROD-005 |
| **AYU-MKT-005** | Shopping Cart State Machine & Guest-to-User Sync | Phase 12 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-MKT-004, AYU-AUTH-002 |
| **AYU-MKT-006** | Customer Wishlist & Saved Products Management | Phase 12 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-MKT-004, AYU-AUTH-002 |
| **AYU-MKT-007** | Verified Buyer Reviews & Rating Moderation | Phase 12 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-MKT-004 |
| **AYU-MKT-008** | Customer Account Portal & Order Overview | Phase 12 | `HIGH` | `BACKLOG` | BACKEND | AYU-AUTH-002, AYU-FE-001 |
| **AYU-MKT-009** | Marketplace SEO, Schema.org & OpenGraph Optimization | Phase 12 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-MKT-004 |
| **AYU-B2B-001** | B2B Wholesale Catalogue & Tiered Pricing | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-PROD-004, AYU-RBAC-007 |
| **AYU-B2B-002** | Minimum Order Quantity (MOQ) & Bulk Packaging Rules | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-001 |
| **AYU-B2B-003** | Request for Quotation (RFQ) Creation Workflow | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-B2B-002 |
| **AYU-B2B-004** | Supplier RFQ Matching & Broadcast Engine | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-003 |
| **AYU-B2B-005** | Supplier Quotation Submission & Cost Breakdown | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-B2B-004 |
| **AYU-B2B-006** | Quotation Revision & Counter-offer Negotiation | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-005 |
| **AYU-B2B-007** | Multi-Supplier Quotation Comparison Matrix | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-005 |
| **AYU-B2B-008** | B2B Purchase Order (PO) Generation & Acceptance | Phase 13 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-B2B-007 |
| **AYU-B2B-009** | B2B Milestone-based Order Tracking | Phase 13 | `HIGH` | `BACKLOG` | BACKEND | AYU-B2B-008 |
| **AYU-ORD-001** | Order Checkout & Creation Engine | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-MKT-005, AYU-PROD-009 |
| **AYU-ORD-002** | Order Lifecycle State Machine | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-003** | Pricing Calculation, Taxes & Discount Pipeline | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-004** | Payment Transaction Ledger & Gateway Adapter | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-001 |
| **AYU-ORD-005** | Webhook Ingestion & Payment Verification | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-004 |
| **AYU-ORD-006** | Refund & Credit Note Management | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-004, AYU-ORD-005 |
| **AYU-ORD-007** | Stock Allocation, Reservation & De-allocation | Phase 14 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-ORD-001, AYU-PROD-009 |
| **AYU-ORD-008** | GST Invoice Generation & PDF Engine | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-003 |
| **AYU-ORD-009** | Shipment Fulfillment Records & Dispatch Tracking | Phase 14 | `HIGH` | `BACKLOG` | BACKEND | AYU-ORD-002 |
| **AYU-ADM-001** | Executive Analytics & Operational Metrics Dashboard | Phase 15 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-FE-002, AYU-ORD-001, AYU-REG-006 |
| **AYU-ADM-002** | Comprehensive User Management Console | Phase 15 | `HIGH` | `BACKLOG` | BACKEND | AYU-ADM-001, AYU-AUTH-008 |
| **AYU-ADM-003** | Organization & Tenant Governance Console | Phase 15 | `HIGH` | `BACKLOG` | BACKEND | AYU-ADM-002 |
| **AYU-ADM-004** | Manufacturer & Distributor Verification Review Desk | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-RBAC-007 |
| **AYU-ADM-005** | Product Moderation & Compliance Approval Desk | Phase 15 | `CRITICAL` | `BACKLOG` | FRONTEND | AYU-PROD-007 |
| **AYU-ADM-006** | Regulatory Service & Case Administration Desk | Phase 15 | `HIGH` | `BACKLOG` | FRONTEND | AYU-REG-006 |
| **AYU-ADM-007** | Consultant Roster & Workload Reallocation Desk | Phase 15 | `MEDIUM` | `BACKLOG` | FRONTEND | AYU-ADM-006 |
| **AYU-ADM-008** | Platform Order & Transaction Oversight Desk | Phase 15 | `HIGH` | `BACKLOG` | FRONTEND | AYU-ORD-002, AYU-ORD-004 |
| **AYU-ADM-009** | Platform CMS & Content Publishing Console | Phase 15 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-ADM-001 |
| **AYU-ADM-010** | Customer Support Helpdesk & Ticket Management | Phase 15 | `MEDIUM` | `BACKLOG` | BACKEND | AYU-ADM-001 |
| **AYU-ADM-011** | Centralized Audit Log & Activity Trail Viewer | Phase 15 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DB-007, AYU-ADM-001 |
| **AYU-ADM-012** | System Configuration & Feature Flag Management | Phase 15 | `HIGH` | `BACKLOG` | BACKEND | AYU-ADM-001 |
| **AYU-TST-001** | Backend Unit & Service Mocking Test Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-ORD-001, AYU-REG-006, AYU-AUTH-001 |
| **AYU-TST-002** | Controller & API Integration Test Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-TST-001, AYU-API-008 |
| **AYU-TST-003** | Database Migration & Integrity Regression Tests | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-DB-010 |
| **AYU-TST-004** | Frontend Unit & Component Test Suite | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-FE-010, AYU-AUTH-001 |
| **AYU-TST-005** | End-to-End API Integration & Contract Validation | Phase 16 | `CRITICAL` | `BACKLOG` | INTEGRATION | AYU-TST-002, AYU-FE-008 |
| **AYU-TST-006** | Role-Based Access Control & Security Pentest Suite | Phase 16 | `CRITICAL` | `BACKLOG` | TESTING | AYU-RBAC-002, AYU-RBAC-003 |
| **AYU-TST-007** | Webhook Idempotency & Concurrency Stress Testing | Phase 16 | `HIGH` | `BACKLOG` | TESTING | AYU-ORD-005, AYU-ORD-007 |
| **AYU-TST-008** | Frontend Accessibility (WCAG 2.1 AA) & SEO Audit | Phase 16 | `MEDIUM` | `BACKLOG` | TESTING | AYU-MKT-009, AYU-FE-011 |
| **AYU-TST-009** | Cross-Browser & Mobile Viewport Compatibility Audit | Phase 16 | `MEDIUM` | `BACKLOG` | TESTING | AYU-TST-008 |
| **AYU-DEP-001** | Monorepo Production Build & Bundle Optimization | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-TST-001, AYU-TST-005 |
| **AYU-DEP-002** | Environment Configuration & Secret Management Review | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-DEP-001 |
| **AYU-DEP-003** | PostgreSQL Migration Runbook & Rollback Strategy | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-DB-010 |
| **AYU-DEP-004** | Reverse Proxy & Nginx Routing Configuration | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-001 |
| **AYU-DEP-005** | HTTPS / TLS Certificate & Security Header Setup | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-004 |
| **AYU-DEP-006** | Structured Logging & Error Capture Configuration | Phase 17 | `HIGH` | `BACKLOG` | DEVOPS | AYU-DEP-001 |
| **AYU-DEP-007** | Database Backup, Snapshot & Recovery Runbook | Phase 17 | `CRITICAL` | `BACKLOG` | DEVOPS | AYU-DEP-003 |
| **AYU-DEP-008** | Health Checks & Production Monitoring Setup | Phase 17 | `CRITICAL` | `BACKLOG` | BACKEND | AYU-DEP-001 |
| **AYU-DEP-009** | Production Smoke Test Plan & Release Sign-Off Checklist | Phase 17 | `CRITICAL` | `BACKLOG` | DOCUMENTATION | AYU-DEP-001, AYU-DEP-008 |
