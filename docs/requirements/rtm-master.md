# AyurSetu Master Requirements Traceability Matrix (RTM)

**Document ID:** `AYU-RTM-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Master Traceability Matrix

| Req ID | Requirement Description | Design Document | Architecture Module | Verification Test Type | Target Release Gate |
|---|---|---|---|---|---|
| **FR-REG-001** | Service catalog with 6 AYUSH services | `prd-regulatory.md` | `RegulatoryModule` | Unit + UI Snapshot | MVP-1 (Alpha) |
| **FR-REG-006** | 4-question classification tool | `prd-regulatory.md` | `RegulatoryModule` | Unit + Decision Matrix | MVP-1 (Alpha) |
| **FR-REG-010** | Schedule T GMP checklist | `prd-regulatory.md` | `RegulatoryModule` | Unit + Form Test | MVP-1 (Alpha) |
| **FR-REG-011** | 10-stage regulatory case state machine | `prd-regulatory.md` | `CasesModule` | Integration + State Machine | MVP-1 (Alpha) |
| **FR-REG-016** | Dynamic fee estimator algorithm | `prd-regulatory.md` | `QuotationsModule` | Unit Math Test (18% GST) | MVP-1 (Alpha) |
| **FR-REG-020** | Split-screen consultant workspace | `prd-regulatory.md` | `ConsultantsModule` | Component + End-to-End | MVP-1 (Alpha) |
| **FR-MKT-001** | 8-category AYUSH product taxonomy | `prd-marketplace.md` | `CategoriesModule` | Integration + DB Query | MVP-2 (Beta) |
| **FR-MKT-004** | Verified Seller Badge assignment | `prd-marketplace.md` | `OrganizationsModule` | Component Render Test | MVP-2 (Beta) |
| **FR-MKT-007** | Faceted multi-filter catalog search | `prd-marketplace.md` | `ProductsModule` | API Integration + Search | MVP-2 (Beta) |
| **FR-MKT-011** | 3-way product comparison matrix | `prd-marketplace.md` | `ProductsModule` | Component Render Test | MVP-2 (Beta) |
| **FR-MKT-016** | Cart state management & guest sync | `prd-marketplace.md` | `CartModule` | Unit + Zustand Store Test | MVP-3 (Commercial) |
| **FR-MKT-021** | Statutory GST tax invoice generation | `prd-marketplace.md` | `OrdersModule` | Unit Calculation + PDF | MVP-3 (Commercial) |
| **FR-MKT-022** | 5-stage order tracking with AWB | `prd-marketplace.md` | `ShipmentsModule` | Integration + UI Stepper | MVP-3 (Commercial) |
| **FR-MKT-026** | Wholesale MOQ & tiered pricing | `prd-marketplace.md` | `ProductsModule` | Unit Calculation Test | MVP-2 (Beta) |
| **FR-MKT-028** | Multi-item RFQ builder & broadcast | `prd-marketplace.md` | `RfqModule` | Integration + Workflow | MVP-2 (Beta) |
| **FR-MKT-031** | Supplier bid comparison matrix | `prd-marketplace.md` | `QuotationsModule` | Component Render Test | MVP-2 (Beta) |
| **FR-ADM-002** | Multi-tenant organization isolation | `prd-admin.md` | `CommonModule (Guards)` | Security Pentest + Auth | MVP-1 (Alpha) |
| **FR-ADM-005** | 4-level verification review desk | `prd-admin.md` | `AdminModule` | Integration + Moderation | MVP-1 (Alpha) |
| **FR-ADM-011** | Automated Schedule E1 poison check | `prd-admin.md` | `ProductsModule` | Unit Rule Engine Test | MVP-2 (Beta) |
| **FR-ADM-016** | Immutable security audit logging | `prd-admin.md` | `AuditModule` | Database Immutability | MVP-1 (Alpha) |
