# AyurSetu Architecture – Platform-Level Administrative Roles

**Document ID:** `AYU-ARC-002`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Platform Role Hierarchy & Segregation of Duties

Platform roles manage the internal operational infrastructure of AyurSetu. They are system-wide roles distinct from tenant-scoped business memberships.

```mermaid
graph TD
    SA[SUPER_ADMIN] --> ADM[ADMIN]
    ADM --> RA[REGULATORY_ADMIN]
    ADM --> VO[VERIFICATION_OFFICER]
    ADM --> PM[PRODUCT_MODERATOR]
    ADM --> OM[ORDER_MANAGER]
    ADM --> SA_AGENT[SUPPORT_AGENT]
```

---

## 2. Platform Role Specifications

| Platform Role | Scope & Primary Authority | Operational Boundaries |
|---|---|---|
| `SUPER_ADMIN` | **Full Root Authority:** System configuration, database migrations, fee schedules, admin role assignments, platform disaster recovery, feature flags. | Cannot be suspended or demoted by other admins. Access logged to immutable audit trail. |
| `ADMIN` | **Operational Governance:** Organization approvals, user account suspensions, tenant recovery, dispute mediation, financial reconciliation. | Cannot modify system feature flags or assign SUPER_ADMIN roles. |
| `REGULATORY_ADMIN` | **Consultancy Governance:** Regulatory service catalog maintenance, fee estimator parameters, consultant roster management, case reallocation. | Scoped to regulatory domain. Cannot approve seller marketplace payouts. |
| `VERIFICATION_OFFICER` | **Entity Vetting Desk:** Auditing manufacturer Form 25D licenses, GMP certificates, GSTIN, PAN, and issuing Level 3 Verified Badges. | Restricted to credential verification. Cannot modify catalog pricing or execute refunds. |
| `PRODUCT_MODERATOR` | **Catalog Moderation Desk:** Screening new products against Schedule E1 poison lists, validating label claims, approving/rejecting listings. | Cannot approve organization business licenses or access client legal case documents. |
| `ORDER_MANAGER` | **Commercial Oversight:** Order lifecycle monitoring, fulfillment tracking, 3PL logistics dispatch audits, authorizing customer refunds. | Scoped to commerce domain. Cannot access regulatory legal dossiers. |
| `SUPPORT_AGENT` | **Helpdesk & Inquiries:** Responding to customer inquiries, tracking support tickets, escalating disputes to Admin. | Read-only access to customer order status; cannot modify database records directly. |
