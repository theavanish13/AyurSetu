# AyurSetu Architecture – Organization-Level Multi-Tenant Roles

**Document ID:** `AYU-ARC-003`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Multi-Tenant Role Architecture

AyurSetu enforces strict multi-tenancy. External users operate within the context of an **Organization** (e.g. Nirmal Ayur Pvt Ltd). A user can belong to multiple organizations with different roles in each tenant.

```mermaid
graph TD
    SO[SELLER_OWNER] --> SS[SELLER_STAFF]
    DST_OWNER[DISTRIBUTOR] --> DST_STAFF[DISTRIBUTOR_STAFF]
    CONSULTANT[CONSULTANT]
    CUSTOMER[CUSTOMER]
```

---

## 2. Organization Role Specifications

| Tenant Role | Tenant Scope | Key Capabilities & Authorizations |
|---|---|---|
| `SELLER_OWNER` | Manufacturer / Brand Owner | **Root Tenant Admin:** Legal agreements, billing, inviting staff, submitting verification documents, creating products, signing Purchase Orders. |
| `SELLER_STAFF` | Manufacturer / Brand Owner | **Operational Delegated Access:** Managing product catalog drafts, updating variant inventory, uploading packaging photos, managing order dispatch. |
| `DISTRIBUTOR` | Wholesale Stockist / Distributor | **B2B Procurement:** Accessing wholesale price tiers, compiling multi-item quote lists (`st.quote`), submitting RFQs, issuing Purchase Orders. |
| `DISTRIBUTOR_STAFF` | Wholesale Stockist / Distributor | Browsing wholesale catalog, drafting quote requests, tracking order deliveries. |
| `CONSULTANT` | Regulatory Advisory Network | **Case Advisory Access:** Split-screen review workspace, annotating client documents, flagging deficiencies, drafting SLA query replies for assigned cases only. |
| `CUSTOMER` | Retail Buyer (B2C) | Public store shopping, cart checkout, order tracking, writing reviews, managing saved shipping addresses and personal wishlist. |
