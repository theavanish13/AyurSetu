# AyurSetu Engineering Backlog

This backlog organizes all **181 tasks** across business domains for sprint planning.

---

## 1. Domain A: Regulatory Consultancy Platform

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-REG-001** | Regulatory Service Catalogue & Pricing | `CRITICAL` | AYU-DB-009, AYU-RBAC-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-002** | Dynamic Service Form & Requirement Configuration | `HIGH` | AYU-REG-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-003** | Service Application Submission Workflow | `CRITICAL` | AYU-REG-002, AYU-AUTH-007 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-004** | AYUSH Product Classification Engine | `HIGH` | AYU-REG-003 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-005** | GMP & Compliance Checklist System | `HIGH` | AYU-REG-001 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-006** | Regulatory Case Management Lifecycle | `CRITICAL` | AYU-REG-003 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-007** | Consultant Assignment & Workload Distribution | `HIGH` | AYU-REG-006, AYU-RBAC-007 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-008** | Regulatory Quotations & Fee Estimation Engine | `HIGH` | AYU-REG-006 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-009** | Client Quotation Acceptance & Milestone Payment | `HIGH` | AYU-REG-008 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-010** | Case Activity Stream, Timeline & Milestone Tracking | `HIGH` | AYU-REG-006 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-011** | Consultant Case Review Workspace & Defect Tagging | `CRITICAL` | AYU-REG-007, AYU-REG-010 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| **AYU-REG-012** | Client Regulatory Self-Service Dashboard | `HIGH` | AYU-REG-006, AYU-REG-010 | [PHASE-09-REGULATORY-CONSULTANCY.md](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |

---

## 2. Domain B: B2B & B2C Marketplace

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-PROD-001** | Category & Subcategory Taxonomy Management | `CRITICAL` | AYU-DB-009 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-002** | Brand Registration & Manufacturer Authorization | `HIGH` | AYU-PROD-001, AYU-RBAC-007 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-003** | Product Creation & AYUSH Formulation Attributes | `CRITICAL` | AYU-PROD-002 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-004** | Product Variants (SKU, Packaging, Size, Batch) | `CRITICAL` | AYU-PROD-003 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-005** | Product Media Gallery & Certificate Association | `HIGH` | AYU-PROD-004, AYU-DOC-001 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-006** | Product Classification & Compliance Pre-Check | `HIGH` | AYU-PROD-003 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-007** | Product Moderation & Compliance Approval Desk | `CRITICAL` | AYU-PROD-005, AYU-RBAC-007 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-008** | Product Publishing, Archival & Deprecation Lifecycle | `HIGH` | AYU-PROD-007 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-PROD-009** | Base Inventory Foundation & Stock Allocation | `CRITICAL` | AYU-PROD-004 | [PHASE-11-PRODUCT-CATALOGUE.md](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| **AYU-MKT-001** | Marketplace Homepage & Hero Discovery | `HIGH` | AYU-PROD-008, AYU-FE-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-002** | Category Navigation & Hierarchical Browsing | `HIGH` | AYU-MKT-001, AYU-PROD-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-003** | Faceted Search, Multi-Filter & Attribute Sorting | `CRITICAL` | AYU-MKT-002 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-004** | Product Detail Page (PDP) & Ayurvedic Dosage Guide | `CRITICAL` | AYU-MKT-003, AYU-PROD-005 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-005** | Shopping Cart State Machine & Guest-to-User Sync | `CRITICAL` | AYU-MKT-004, AYU-AUTH-002 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-006** | Customer Wishlist & Saved Products Management | `MEDIUM` | AYU-MKT-004, AYU-AUTH-002 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-007** | Verified Buyer Reviews & Rating Moderation | `MEDIUM` | AYU-MKT-004 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-008** | Customer Account Portal & Order Overview | `HIGH` | AYU-AUTH-002, AYU-FE-001 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-MKT-009** | Marketplace SEO, Schema.org & OpenGraph Optimization | `MEDIUM` | AYU-MKT-004 | [PHASE-12-PUBLIC-MARKETPLACE.md](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| **AYU-B2B-001** | B2B Wholesale Catalogue & Tiered Pricing | `CRITICAL` | AYU-PROD-004, AYU-RBAC-007 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-002** | Minimum Order Quantity (MOQ) & Bulk Packaging Rules | `HIGH` | AYU-B2B-001 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-003** | Request for Quotation (RFQ) Creation Workflow | `CRITICAL` | AYU-B2B-002 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-004** | Supplier RFQ Matching & Broadcast Engine | `HIGH` | AYU-B2B-003 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-005** | Supplier Quotation Submission & Cost Breakdown | `CRITICAL` | AYU-B2B-004 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-006** | Quotation Revision & Counter-offer Negotiation | `HIGH` | AYU-B2B-005 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-007** | Multi-Supplier Quotation Comparison Matrix | `HIGH` | AYU-B2B-005 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-008** | B2B Purchase Order (PO) Generation & Acceptance | `CRITICAL` | AYU-B2B-007 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-B2B-009** | B2B Milestone-based Order Tracking | `HIGH` | AYU-B2B-008 | [PHASE-13-B2B-AND-RFQ.md](../phases/PHASE-13-B2B-AND-RFQ.md) |
| **AYU-ORD-001** | Order Checkout & Creation Engine | `CRITICAL` | AYU-MKT-005, AYU-PROD-009 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-002** | Order Lifecycle State Machine | `CRITICAL` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-003** | Pricing Calculation, Taxes & Discount Pipeline | `CRITICAL` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-004** | Payment Transaction Ledger & Gateway Adapter | `CRITICAL` | AYU-ORD-001 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-005** | Webhook Ingestion & Payment Verification | `CRITICAL` | AYU-ORD-004 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-006** | Refund & Credit Note Management | `HIGH` | AYU-ORD-004, AYU-ORD-005 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-007** | Stock Allocation, Reservation & De-allocation | `CRITICAL` | AYU-ORD-001, AYU-PROD-009 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-008** | GST Invoice Generation & PDF Engine | `HIGH` | AYU-ORD-003 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| **AYU-ORD-009** | Shipment Fulfillment Records & Dispatch Tracking | `HIGH` | AYU-ORD-002 | [PHASE-14-ORDERS-AND-PAYMENTS.md](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |

---

## 3. Domain C: Admin Operations & Platform Governance

| Task ID | Title | Priority | Dependencies | Document |
|---|---|---|---|---|
| **AYU-RBAC-001** | Granular Permission Registry & Dynamic Evaluation | `CRITICAL` | AYU-ROLE-004, AYU-AUTH-008 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-002** | Authentication & Organization Guards | `CRITICAL` | AYU-RBAC-001, AYU-API-010 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-003** | Resource Ownership Verification Engine | `CRITICAL` | AYU-RBAC-002, AYU-ROLE-006 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-004** | Manufacturer Onboarding & Verification Submission | `CRITICAL` | AYU-AUTH-007, AYU-RBAC-002 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-005** | Brand Owner Onboarding & Verification Submission | `HIGH` | AYU-AUTH-007 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-006** | Distributor Onboarding & Verification Submission | `HIGH` | AYU-AUTH-007 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-007** | Admin Verification Review, Approval & Badging Desk | `CRITICAL` | AYU-RBAC-004, AYU-RBAC-005, AYU-RBAC-006, AYU-FE-006 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-RBAC-008** | Document Resubmission & Verification Audit History | `HIGH` | AYU-RBAC-007 | [PHASE-08-RBAC-AND-VERIFICATION.md](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| **AYU-ADM-001** | Executive Analytics & Operational Metrics Dashboard | `CRITICAL` | AYU-FE-002, AYU-ORD-001, AYU-REG-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-002** | Comprehensive User Management Console | `HIGH` | AYU-ADM-001, AYU-AUTH-008 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-003** | Organization & Tenant Governance Console | `HIGH` | AYU-ADM-002 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-004** | Manufacturer & Distributor Verification Review Desk | `CRITICAL` | AYU-RBAC-007 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-005** | Product Moderation & Compliance Approval Desk | `CRITICAL` | AYU-PROD-007 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-006** | Regulatory Service & Case Administration Desk | `HIGH` | AYU-REG-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-007** | Consultant Roster & Workload Reallocation Desk | `MEDIUM` | AYU-ADM-006 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-008** | Platform Order & Transaction Oversight Desk | `HIGH` | AYU-ORD-002, AYU-ORD-004 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-009** | Platform CMS & Content Publishing Console | `MEDIUM` | AYU-ADM-001 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-010** | Customer Support Helpdesk & Ticket Management | `MEDIUM` | AYU-ADM-001 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-011** | Centralized Audit Log & Activity Trail Viewer | `CRITICAL` | AYU-DB-007, AYU-ADM-001 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| **AYU-ADM-012** | System Configuration & Feature Flag Management | `HIGH` | AYU-ADM-001 | [PHASE-15-ADMIN-OPERATIONS.md](../phases/PHASE-15-ADMIN-OPERATIONS.md) |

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
| **AYU-ARCH-009** | Multi-Tenant Data Isolation Strategy | `CRITICAL` | AYU-ARCH-008, AYU-ROLE-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-010** | Shared Monorepo Packages Architecture | `HIGH` | AYU-ARCH-001 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-011** | Centralized Error Handling & Logging Architecture | `HIGH` | AYU-ARCH-006 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-ARCH-012** | Database Transaction Management Strategy | `HIGH` | AYU-ARCH-002, AYU-ARCH-009 | [PHASE-03-SYSTEM-ARCHITECTURE.md](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| **AYU-DB-001** | Domain Entity Identification & Data Dictionary | `CRITICAL` | AYU-REQ-004, AYU-ARCH-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-002** | Conceptual & Logical Entity-Relationship Diagram (ERD) | `CRITICAL` | AYU-DB-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-003** | Primary Keys, Foreign Keys & Referential Integrity | `HIGH` | AYU-DB-002 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-004** | Performance Indexing & Query Optimization Strategy | `HIGH` | AYU-DB-002 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-005** | Enum Registry & Value Constraint Types | `HIGH` | AYU-DB-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-006** | Database Normalization & Data Integrity Rules | `MEDIUM` | AYU-DB-002 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-007** | Soft-Deletion & Temporal Audit Trail Strategy | `HIGH` | AYU-DB-001 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-008** | Transaction Isolation & Concurrency Control | `HIGH` | AYU-ARCH-012 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-009** | Comprehensive Prisma Schema Implementation | `CRITICAL` | AYU-DB-001, AYU-DB-002, AYU-DB-003, AYU-DB-004, AYU-DB-005 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-010** | Migration Pipeline & Verification Strategy | `HIGH` | AYU-DB-009 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-DB-011** | Database Seeding & Mock Factory Architecture | `HIGH` | AYU-DB-010 | [PHASE-04-DATABASE-DESIGN.md](../phases/PHASE-04-DATABASE-DESIGN.md) |
| **AYU-API-001** | Backend Module Boundaries & Dependency Graph | `CRITICAL` | AYU-ARCH-002, AYU-ARCH-006 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-002** | Controller & Service Engineering Standards | `HIGH` | AYU-API-001 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-003** | DTO Validation Pipeline & Class-Validator Standards | `HIGH` | AYU-API-002 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-004** | Repository & Prisma Data Access Conventions | `HIGH` | AYU-DB-009 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-005** | RESTful URI Conventions & Versioning Strategy | `HIGH` | AYU-API-001 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-006** | Standard Request, Response & Pagination Envelopes | `CRITICAL` | AYU-API-002 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-007** | Query Filtering, Searching & Multi-Sort Conventions | `MEDIUM` | AYU-API-006 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-008** | Global Exception Filter & HTTP Status Mappings | `CRITICAL` | AYU-API-002 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-009** | API Authentication & JWT Extraction Pipeline | `CRITICAL` | AYU-ARCH-007 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-010** | API Authorization Guards & Policy Decorators | `CRITICAL` | AYU-API-009, AYU-ROLE-005 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-API-011** | OpenAPI 3.0 / Swagger Documentation Standards | `HIGH` | AYU-API-002, AYU-API-006 | [PHASE-05-BACKEND-AND-API-ARCHITECTURE.md](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| **AYU-FE-001** | Public Web Route Hierarchy & App Router Layouts | `CRITICAL` | AYU-ARCH-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-002** | Admin Dashboard Route Hierarchy & App Router Layouts | `CRITICAL` | AYU-ARCH-005 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-003** | Feature-Based Component Organization Standards | `HIGH` | AYU-FE-001, AYU-FE-002 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-004** | Tailwind CSS 4 Design Tokens & Color Palettes | `HIGH` | AYU-ARCH-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-005** | Form Infrastructure & Zod Validation Engine | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-006** | Reusable Data Table & Filter System | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-007** | Modal, Dialog & Slide-Over Drawer Infrastructure | `MEDIUM` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-008** | API Client, React Query & Server State Management | `CRITICAL` | AYU-API-006, AYU-ARCH-007 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-009** | UI Feedback, Loading Skeletons & Error Boundaries | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-010** | Shared UI Component Library in @ayursetu/ui | `HIGH` | AYU-FE-004 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-FE-011** | Responsive Design, Mobile Optimization & Accessibility | `MEDIUM` | AYU-FE-010 | [PHASE-06-FRONTEND-ARCHITECTURE.md](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| **AYU-AUTH-001** | User Registration & Account Creation | `CRITICAL` | AYU-DB-009, AYU-ARCH-007, AYU-FE-005 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-002** | Local User Authentication & Login Pipeline | `CRITICAL` | AYU-AUTH-001 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-003** | User Logout & Session Revocation | `HIGH` | AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-004** | JWT Access & Refresh Token Management | `CRITICAL` | AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-005** | Google OAuth 2.0 & Account Linking | `HIGH` | AYU-AUTH-002 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-006** | Email Verification & Password Recovery | `HIGH` | AYU-AUTH-001 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-007** | Organization Creation & Profile Setup | `CRITICAL` | AYU-AUTH-001, AYU-DB-009 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-008** | Organization Memberships & Role Assignment | `HIGH` | AYU-AUTH-007 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-009** | Organization Member Invitations & Acceptance Flow | `HIGH` | AYU-AUTH-008 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-AUTH-010** | Multi-Tenant Organization Context Switching | `CRITICAL` | AYU-AUTH-008, AYU-FE-008 | [PHASE-07-AUTH-AND-ORGANIZATIONS.md](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| **AYU-DOC-001** | Secure Document Upload Pipeline & Type Validation | `CRITICAL` | AYU-DB-009, AYU-AUTH-002 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-002** | Document Metadata, Tagging & Categorization | `HIGH` | AYU-DOC-001 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-003** | Multi-Tenant Document Ownership & Isolation | `CRITICAL` | AYU-DOC-002, AYU-RBAC-003 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-004** | Document Access Control & Pre-signed URL Security | `HIGH` | AYU-DOC-003 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-005** | Document Verification & Compliance Review Actions | `HIGH` | AYU-DOC-002, AYU-RBAC-007 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-006** | Document Versioning & Change Audit Log | `HIGH` | AYU-DOC-005 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-007** | In-App Document Preview & Annotation Viewer | `MEDIUM` | AYU-DOC-004 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-DOC-008** | Expiry Tracking, Automated Renewal Alerts & Reminders | `HIGH` | AYU-DOC-002 | [PHASE-10-DOCUMENT-MANAGEMENT.md](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| **AYU-TST-001** | Backend Unit & Service Mocking Test Suite | `CRITICAL` | AYU-ORD-001, AYU-REG-006, AYU-AUTH-001 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-002** | Controller & API Integration Test Suite | `CRITICAL` | AYU-TST-001, AYU-API-008 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-003** | Database Migration & Integrity Regression Tests | `HIGH` | AYU-DB-010 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-004** | Frontend Unit & Component Test Suite | `HIGH` | AYU-FE-010, AYU-AUTH-001 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-005** | End-to-End API Integration & Contract Validation | `CRITICAL` | AYU-TST-002, AYU-FE-008 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-006** | Role-Based Access Control & Security Pentest Suite | `CRITICAL` | AYU-RBAC-002, AYU-RBAC-003 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-007** | Webhook Idempotency & Concurrency Stress Testing | `HIGH` | AYU-ORD-005, AYU-ORD-007 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-008** | Frontend Accessibility (WCAG 2.1 AA) & SEO Audit | `MEDIUM` | AYU-MKT-009, AYU-FE-011 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-TST-009** | Cross-Browser & Mobile Viewport Compatibility Audit | `MEDIUM` | AYU-TST-008 | [PHASE-16-TESTING-AND-HARDENING.md](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| **AYU-DEP-001** | Monorepo Production Build & Bundle Optimization | `CRITICAL` | AYU-TST-001, AYU-TST-005 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-002** | Environment Configuration & Secret Management Review | `CRITICAL` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-003** | PostgreSQL Migration Runbook & Rollback Strategy | `CRITICAL` | AYU-DB-010 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-004** | Reverse Proxy & Nginx Routing Configuration | `HIGH` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-005** | HTTPS / TLS Certificate & Security Header Setup | `HIGH` | AYU-DEP-004 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-006** | Structured Logging & Error Capture Configuration | `HIGH` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-007** | Database Backup, Snapshot & Recovery Runbook | `CRITICAL` | AYU-DEP-003 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-008** | Health Checks & Production Monitoring Setup | `CRITICAL` | AYU-DEP-001 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
| **AYU-DEP-009** | Production Smoke Test Plan & Release Sign-Off Checklist | `CRITICAL` | AYU-DEP-001, AYU-DEP-008 | [PHASE-17-DEPLOYMENT-PREPARATION.md](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |
