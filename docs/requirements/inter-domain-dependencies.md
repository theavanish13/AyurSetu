# AyurSetu Feature Dependency & Inter-Domain Matrix

**Document ID:** `AYU-DEP-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Inter-Domain Architectural Dependencies

The AyurSetu platform enforces a clean directional dependency graph across its core domains to prevent circular logic and ensure modular isolation:

```mermaid
graph TD
    IDN[Identity & Tenant Context] --> ORG[Organization Governance]
    ORG --> DOC[Central Document Vault]
    ORG --> VER[Verification Review Desk]
    
    VER --> REG[Regulatory Consultancy]
    DOC --> REG
    
    VER --> PRD[Product Catalogue]
    DOC --> PRD
    
    PRD --> MKT[B2C Public Marketplace]
    PRD --> B2B[B2B Wholesale & RFQ]
    
    MKT --> ORD[Orders & Checkout]
    B2B --> ORD
    
    ORD --> PAY[Payment Ledger & Invoicing]
    
    REG --> ADM[Admin Governance & Audit]
    PRD --> ADM
    ORD --> ADM
    PAY --> ADM
```

---

## 2. Cross-Domain Rule Matrix

| Source Domain | Dependent Domain | Dependency Nature & Enforcement Rule |
|---|---|---|
| **Identity & Tenancy** | **All Domains** | Every business entity must carry a validated `organization_id`. |
| **Verification Desk** | **Product Catalogue** | Only Level 3 `VERIFIED` manufacturers/brands can submit products for moderation. |
| **Document Vault** | **Regulatory Cases** | Applications require certified identity and premise documents from the vault. |
| **Document Vault** | **Product Listings** | Products claiming therapeutic properties require linked COA lab test documents. |
| **Product Moderation** | **Public Marketplace** | Unapproved products (`PENDING_MODERATION` or `REJECTED`) are excluded from search. |
| **Verification Desk** | **B2B Wholesale** | Wholesale bulk price tiers and RFQ submission are gated strictly to verified distributors. |
| **Product Variants** | **Inventory & Orders** | Orders lock unit price and reserve variant stock in an atomic database transaction. |
| **Commercial Orders** | **Audit Trail** | All payment status changes and refund issuances create immutable audit log entries. |
