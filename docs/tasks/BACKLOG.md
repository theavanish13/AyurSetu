# AyurSetu Engineering Backlog

This backlog organizes all **181 tasks** across business domains for sprint planning.

---

## 1. Domain A: Regulatory Consultancy Platform

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-REG-001** | 6 Core Regulatory Services Catalog | `CRITICAL` | AYU-DB-004, AYU-BE-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-002** | Dynamic Fee Estimator & Cost Calculation Engine | `HIGH` | AYU-REG-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-003** | 4-Question Interactive Classification Checker | `HIGH` | AYU-REG-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-004** | Regulatory Application Intake & Questionnaire Flow | `CRITICAL` | AYU-REG-001, AYU-DOC-002 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-005** | 10-Stage Regulatory Case State Machine | `CRITICAL` | AYU-REG-004, AYU-DB-004 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-006** | Consultant Workload Balancing & Assignment Service | `HIGH` | AYU-REG-005 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-007** | Quotation Generation & Milestone Payment Processing | `HIGH` | AYU-REG-005, AYU-ORD-002 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-008** | Statutory Dossier Preparation & Review Pipeline | `HIGH` | AYU-REG-005, AYU-DOC-002 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-009** | Statutory Query Requisition & Resolution Workflow | `HIGH` | AYU-REG-008 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-010** | Client Regulatory Dashboard & Milestone Tracker UI | `CRITICAL` | AYU-REG-005, AYU-FE-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-011** | Consultant Case Management Desk UI | `CRITICAL` | AYU-REG-005, AYU-FE-002 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-012** | Regulatory State Machine E2E Testing Suite | `HIGH` | AYU-REG-005, AYU-REG-010 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |

---

## 2. Domain B: B2B & B2C Marketplace

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-MKT-001** | Product Discovery, Faceted Filtering & Search UI | `CRITICAL` | AYU-CAT-008, AYU-FE-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-002** | Product Detail Page (PDP) with Classical Citations & Latin Binomials | `CRITICAL` | AYU-CAT-002, AYU-CAT-003, AYU-CAT-004 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-003** | Interactive 3-Way Product Comparison Matrix | `HIGH` | AYU-MKT-002, AYU-FE-008 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-004** | Shopping Cart Service & 15-Minute Redis Inventory Reservation Lock | `CRITICAL` | AYU-DB-007, AYU-ARCH-009 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-005** | Wishlist & Saved Items Management | `MEDIUM` | AYU-MKT-002 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-006** | Checkout Flow & Pincode Serviceability Check | `CRITICAL` | AYU-MKT-004, AYU-ORD-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-007** | 5-Stage Order Tracking UI & Notifications | `CRITICAL` | AYU-ORD-001, AYU-FE-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-008** | Verified Customer Reviews & Magic Remedies Statutory Filter | `HIGH` | AYU-MKT-002, AYU-ORD-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-009** | Marketplace E2E User Journey Testing Suite | `HIGH` | AYU-MKT-001, AYU-MKT-007 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-B2B-001** | Wholesale Catalog Gating & Verification Check | `CRITICAL` | AYU-VRF-004, AYU-BE-001 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-002** | Tiered Wholesale Pricing & 5x MOQ 8% Volume Discount Engine | `CRITICAL` | AYU-B2B-001, AYU-CAT-002 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-003** | Multi-Item RFQ Builder (st.quote) Tray & Tender Submission | `CRITICAL` | AYU-B2B-002, AYU-FE-008 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-004** | RFQ Broadcast & Targeted Supplier Routing Service | `HIGH` | AYU-B2B-003, AYU-BE-009 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-005** | Manufacturer Bidding & Quotation Submission Desk UI | `CRITICAL` | AYU-B2B-004, AYU-FE-002 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-006** | Side-by-Side Supplier Quotation Comparison Matrix | `HIGH` | AYU-B2B-005 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-007** | Purchase Order (PO) Generation & Digital Acceptance | `HIGH` | AYU-B2B-006 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-008** | B2B Production & Dispatch Milestones Tracking | `HIGH` | AYU-B2B-007 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-009** | B2B Wholesale & RFQ E2E Integration Testing Suite | `HIGH` | AYU-B2B-001, AYU-B2B-007 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-ORD-001** | Order State Machine & Fulfillment Lifecycle Service | `CRITICAL` | AYU-DB-007, AYU-BE-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-002** | Razorpay Payment Gateway Integration & Signature Verification | `CRITICAL` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-003** | Payment Webhook Failure & BullMQ Cron Reconciliation | `CRITICAL` | AYU-ORD-002, AYU-BE-008 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-004** | Escrow Holding & Milestone Release Engine | `HIGH` | AYU-ORD-002, AYU-B2B-008 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-005** | Seller Payout Calculation & T+3 Settlement Engine | `HIGH` | AYU-ORD-001, AYU-BE-008 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-006** | Automated GST Invoicing & Tax Breakdown Engine | `HIGH` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-007** | Returns, Refunds & Cancellation Service | `HIGH` | AYU-ORD-001, AYU-ORD-002 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-008** | Shipping & Logistics Courier Integration (Shiprocket / Delhivery) | `HIGH` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-009** | Order & Commerce E2E Integration Testing Suite | `HIGH` | AYU-ORD-001, AYU-ORD-008 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |

---

## 3. Domain C: Admin Operations & Platform Governance

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-ADM-001** | Admin Executive KPI Dashboard & Operations Metrics | `CRITICAL` | AYU-FE-002, AYU-BE-001 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-002** | User & Organization Management Console UI | `CRITICAL` | AYU-AUTH-007, AYU-FE-002 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-003** | Platform Fee Configuration & Commission Rate Management | `HIGH` | AYU-ORD-005, AYU-FE-002 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-004** | Regulatory Case Oversight & Consultant Workload Management UI | `CRITICAL` | AYU-REG-005, AYU-REG-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-005** | Product Moderation & Compliance Desk UI | `CRITICAL` | AYU-CAT-003, AYU-CAT-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-006** | Seller Verification Queue & Entity Review Desk UI | `CRITICAL` | AYU-VRF-004, AYU-VRF-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-007** | Order Dispute Arbitration & Mediation Workflow | `HIGH` | AYU-ORD-007 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-008** | Financial Ledger & Payout Approval Desk | `HIGH` | AYU-ORD-005 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-009** | CMS, Knowledge Base & Classical Pharmacopeia Management | `MEDIUM` | AYU-FE-002 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-010** | Immutable Audit Log Explorer UI | `HIGH` | AYU-BE-010, AYU-FE-002 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-011** | System Health, Queues & Error Monitoring UI | `MEDIUM` | AYU-BE-008, AYU-ARCH-012 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-012** | Admin Operations E2E Test Suite | `HIGH` | AYU-ADM-001, AYU-ADM-010 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |

---

## 4. Core Architecture, Identity, Documents & Testing

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-REQ-001** | PRD – Platform Vision, User Personas & Strategic Objectives | `CRITICAL` | Stakeholder alignment and project initiation | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-002** | PRD – Regulatory Consultancy Platform Domain | `CRITICAL` | AYU-REQ-001 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-003** | PRD – B2B & B2C Marketplace Platform Domain | `CRITICAL` | AYU-REQ-001 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-004** | PRD – Admin & Operations Governance Domain | `HIGH` | AYU-REQ-002, AYU-REQ-003 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-005** | SRS – System Boundaries, Context Diagrams & External Interfaces | `CRITICAL` | AYU-REQ-001, AYU-REQ-002, AYU-REQ-003, AYU-REQ-004 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-006** | SRS – Data Flow & Information Architecture | `HIGH` | AYU-REQ-005 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-007** | Project Scope Definition & In-Scope / Out-of-Scope Demarcation | `HIGH` | AYU-REQ-001 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-008** | Functional Requirements – Regulatory Consultancy Domain | `CRITICAL` | AYU-REQ-002 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-009** | Functional Requirements – Marketplace & Commerce Domain | `CRITICAL` | AYU-REQ-003 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-010** | Functional Requirements – Admin & Cross-Cutting Domain | `HIGH` | AYU-REQ-004 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-011** | Non-Functional Requirements – Performance, Scalability & Availability | `HIGH` | AYU-REQ-005 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-012** | Statutory AYUSH Regulatory Compliance Specifications | `CRITICAL` | AYU-REQ-002, AYU-REQ-003 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-013** | Security, Privacy & DPDPA Compliance Specifications | `CRITICAL` | AYU-REQ-005 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-014** | MVP Scope Definition & Release Gate Criteria | `HIGH` | AYU-REQ-007, AYU-REQ-008, AYU-REQ-009, AYU-REQ-010 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-015** | Feature Dependency & Inter-Domain Matrix | `HIGH` | AYU-REQ-008, AYU-REQ-009, AYU-REQ-010 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-REQ-016** | Requirements Traceability Matrix (RTM) & Acceptance Verification | `MEDIUM` | AYU-REQ-008, AYU-REQ-009, AYU-REQ-010, AYU-REQ-011 | [PHASE-01-REQUIREMENTS.md](../phases/PHASE-01-REQUIREMENTS.md) |
| **AYU-ROLE-001** | Stakeholder Identification & User Archetype Personas | `CRITICAL` | AYU-REQ-001, AYU-REQ-002, AYU-REQ-003 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-002** | Platform-Level Administrative Roles Definition | `CRITICAL` | AYU-ROLE-001 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-003** | Organization-Level Multi-Tenant Roles Definition | `CRITICAL` | AYU-ROLE-001 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-004** | Atomic Permission Registry Specification | `CRITICAL` | AYU-ROLE-002, AYU-ROLE-003 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-005** | Role-Permission Mapping Matrix & Access Control Policy | `HIGH` | AYU-ROLE-004 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-006** | Resource Ownership Rules & Tenant Isolation Architecture | `CRITICAL` | AYU-ROLE-003, AYU-ROLE-005 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-007** | User Registration, Verification & Authentication Journeys | `HIGH` | AYU-ROLE-001, AYU-ROLE-006 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-008** | Organization Onboarding Journeys (5-Step Wizard & Verification Levels) | `CRITICAL` | AYU-ROLE-007 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-009** | Credential Verification & Badging Journeys | `HIGH` | AYU-ROLE-008 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-010** | Regulatory Consultancy & Advisory Journeys (10-Stage Lifecycle) | `CRITICAL` | AYU-ROLE-006, AYU-ROLE-008 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-011** | B2C Retail Discovery, Comparison & Checkout Journeys | `HIGH` | AYU-ROLE-001 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-012** | B2B Wholesale Catalogue, RFQ & Purchase Order Journeys | `CRITICAL` | AYU-ROLE-003, AYU-ROLE-009 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-013** | Admin Operations, Product Moderation & Governance Journeys | `HIGH` | AYU-ROLE-002 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-014** | Edge Cases, Failures, Revocations & Exception Recovery Journeys | `HIGH` | AYU-ROLE-007, AYU-ROLE-010, AYU-ROLE-012 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-015** | Access Control Evaluation Engine Design & Token Claim Schema | `HIGH` | AYU-ROLE-004, AYU-ROLE-005, AYU-ROLE-006 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ROLE-016** | User Journey Verification Runbook & Acceptance Criteria | `MEDIUM` | AYU-ROLE-007, AYU-ROLE-010, AYU-ROLE-011, AYU-ROLE-012 | [PHASE-02-ROLES-AND-USER-JOURNEYS.md](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| **AYU-ARCH-001** | High-Level Design (HLD) & System Topology | `CRITICAL` | AYU-REQ-002, AYU-ROLE-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-002** | Low-Level Design (LLD) & Service Interactions | `CRITICAL` | AYU-ARCH-001 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-003** | Modular Monolith Architecture & Boundaries | `HIGH` | AYU-ARCH-002 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-004** | Public Web Frontend (Next.js 16) Architecture | `HIGH` | AYU-ARCH-001 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-005** | Admin Dashboard (Next.js 16) Architecture | `HIGH` | AYU-ARCH-001 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-006** | NestJS Modular Backend Architecture | `CRITICAL` | AYU-ARCH-002 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-007** | Authentication & Identity Architecture | `CRITICAL` | AYU-ARCH-001, AYU-ROLE-007 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-008** | Authorization & Policy Enforcement Architecture | `CRITICAL` | AYU-ARCH-007, AYU-ROLE-004 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-009** | Data Storage & Caching Architecture | `CRITICAL` | AYU-ARCH-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-010** | Event-Driven Architecture & Message Queues | `HIGH` | AYU-ARCH-009 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-011** | File Storage & Media Processing Architecture | `HIGH` | AYU-ARCH-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-012** | Observability, Telemetry & Audit Architecture | `HIGH` | AYU-ARCH-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-DB-001** | Domain Entity Identification & Data Dictionary | `CRITICAL` | AYU-REQ-004, AYU-ARCH-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-002** | Conceptual & Logical Entity-Relationship Diagram (ERD) | `CRITICAL` | AYU-DB-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-003** | Identity, Authentication & Tenancy Prisma Models | `CRITICAL` | AYU-DB-002 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-004** | Regulatory Consultancy & Document Vault Prisma Models | `CRITICAL` | AYU-DB-003 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-005** | Product Catalogue, Formulation & Inventory Prisma Models | `CRITICAL` | AYU-DB-003 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-006** | B2B Wholesale Pricing, RFQ & Procurement Prisma Models | `CRITICAL` | AYU-DB-005 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-007** | Orders, Commerce, Escrow & Payment Prisma Models | `CRITICAL` | AYU-DB-005, AYU-DB-006 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-008** | Database Constraints, Check Enums & Referential Integrity | `HIGH` | AYU-DB-007 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-009** | High-Performance Indexes & Full-Text Search | `HIGH` | AYU-DB-008 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-010** | Comprehensive Database Seeding Engine | `HIGH` | AYU-DB-009 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-011** | Prisma Migrations & CI/CD Pipeline Integration | `HIGH` | AYU-DB-010 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-FE-001** | Next.js 16 Web Application Setup & Layout Structure | `CRITICAL` | AYU-ARCH-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-002** | Next.js 16 Admin Dashboard Setup & Navigation | `CRITICAL` | AYU-ARCH-005 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-003** | Tailwind CSS 4 Design Tokens & Authentic Ayurvedic Theme | `CRITICAL` | AYU-FE-001, AYU-FE-002 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-004** | shadcn/ui Component Library Setup & Custom Primitives | `HIGH` | AYU-FE-003 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-005** | Shared UI Package (@ayursetu/ui) Architecture | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-006** | Centralized API Client & Axios Interceptor Pipeline | `CRITICAL` | AYU-BE-004, AYU-FE-001 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-007** | TanStack Query Data Fetching & Caching Strategy | `HIGH` | AYU-FE-006 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-008** | Client State Management Architecture (Zustand Stores) | `HIGH` | AYU-FE-001 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-009** | Form Handling & Zod Validation Pattern | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-010** | Responsive Design, Breakpoints & Accessibility (a11y) | `HIGH` | AYU-FE-003, AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-011** | Error Boundaries, Loading States & Skeleton Screens | `MEDIUM` | AYU-FE-001, AYU-FE-002 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-AUTH-001** | User Registration & Password Hashing Service | `CRITICAL` | AYU-DB-003, AYU-BE-001 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-002** | Local Authentication & Dual-Token JWT Issuance | `CRITICAL` | AYU-AUTH-001 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-003** | SMS/Email OTP Verification Service | `CRITICAL` | AYU-AUTH-001, AYU-BE-009 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-004** | Google OAuth 2.0 Social Login & Account Linking | `HIGH` | AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-005** | Silent Token Refresh & Family-Based Revocation | `CRITICAL` | AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-006** | Password Reset & Account Recovery Flow | `HIGH` | AYU-AUTH-001, AYU-BE-009 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-007** | Multi-Tenant Organization Management Service | `CRITICAL` | AYU-DB-003, AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-008** | Organization Member Invitation & Onboarding | `HIGH` | AYU-AUTH-007 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-009** | Frontend Authentication State & Route Guards | `CRITICAL` | AYU-FE-008, AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-010** | Auth & Tenancy Integration Testing Suite | `HIGH` | AYU-AUTH-009 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-DOC-001** | Document Vault Model & Metadata Schema | `CRITICAL` | AYU-DB-004, AYU-BE-001 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-002** | S3/R2 Presigned Upload & Download Engine | `CRITICAL` | AYU-BE-007, AYU-DOC-001 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-003** | Document Versioning & Audit History | `HIGH` | AYU-DOC-001 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-004** | In-Browser Secure PDF Previewer | `HIGH` | AYU-FE-004, AYU-DOC-002 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-005** | Deficiency Annotation & Rejection Workflow | `HIGH` | AYU-DOC-003, AYU-BE-009 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-006** | Client Document Vault UI | `HIGH` | AYU-FE-001, AYU-DOC-002 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-007** | Admin Document Audit Desk UI | `HIGH` | AYU-FE-002, AYU-DOC-004 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-008** | Document Vault Security & Encryption Hardening | `HIGH` | AYU-DOC-002 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-TST-001** | NestJS Unit & RBAC Guard Test Suite | `CRITICAL` | AYU-VRF-001, AYU-BE-001 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-002** | Multi-Tenant API Supertest Integration Suite | `CRITICAL` | AYU-TST-001, AYU-DB-003 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-003** | Playwright Multi-Persona Browser Journey Suite | `CRITICAL` | AYU-FE-001, AYU-FE-002 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-004** | High-Concurrency Load Testing (k6 / Artillery) | `HIGH` | AYU-MKT-004, AYU-ORD-001 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-005** | Security Hardening, OWASP Top 10 & DPDPA Penetration Test | `CRITICAL` | AYU-ARCH-007, AYU-BE-005 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-006** | Cross-Browser & Device Responsiveness Testing | `MEDIUM` | AYU-FE-010 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-007** | Database Failover & Connection Pool Stress Testing | `HIGH` | AYU-DB-008, AYU-BE-003 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-008** | Chaos Engineering & Dropped Webhook Recovery Verification | `HIGH` | AYU-ORD-003, AYU-BE-008 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-009** | Production Readiness Sign-Off Matrix | `CRITICAL` | AYU-TST-001, AYU-TST-005 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-DEP-001** | Production Multi-Stage Dockerfile Builds (Web, Admin, API) | `CRITICAL` | AYU-TST-009 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-002** | Docker Compose Production Orchestration & Nginx Reverse Proxy | `CRITICAL` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-003** | Automated Database Migration & Production Seeding | `CRITICAL` | AYU-DEP-002, AYU-DB-011 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-004** | SSL/TLS Certificate Provisioning & Security Headers | `HIGH` | AYU-DEP-002 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-005** | Prometheus Metrics, Health Checks & Sentry Error Tracking | `HIGH` | AYU-DEP-002, AYU-ARCH-012 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-006** | Automated PostgreSQL Backup & Disaster Recovery Runbook | `HIGH` | AYU-DEP-002 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-007** | CI/CD GitHub Actions Build, Test & Lint Pipeline | `HIGH` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-008** | Operational Runbooks & Incident Response Playbook | `HIGH` | AYU-DEP-002, AYU-DEP-006 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-009** | Final Acceptance Handover & Architecture Sign-Off | `CRITICAL` | AYU-DEP-001, AYU-DEP-008 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
