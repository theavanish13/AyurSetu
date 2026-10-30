# AyurSetu Architecture – Atomic Permission Registry

**Document ID:** `AYU-ARC-004`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Permission Naming Standard

All atomic permissions follow the standardized hierarchical syntax:
```
<domain>:<resource>:<action>
```

---

## 2. Permission Registry Catalog

### 2.1 Identity & Organization Domain (`auth`, `org`)
* `auth:user:create` – Register new platform user accounts.
* `auth:user:read` – View user profile metadata and login sessions.
* `auth:user:update` – Update profile, password, and notification preferences.
* `auth:user:suspend` – Administrative suspension of user accounts.
* `org:tenant:create` – Create new business organization profile.
* `org:tenant:read` – View organization metadata and verification status.
* `org:tenant:update` – Modify legal entity details, addresses, and contacts.
* `org:tenant:verify` – Administrative approval of Level 3 verified status.
* `org:member:invite` – Send membership invitations to join organization.
* `org:member:manage` – Assign or revoke organization staff roles.

### 2.2 Regulatory Consultancy Domain (`regulatory`, `cases`)
* `reg:service:read` – Browse regulatory services catalog and fee estimators.
* `reg:service:manage` – Admin configuration of services, pricing, and schemas.
* `reg:case:create` – Submit new regulatory assistance application.
* `reg:case:read:own` – View regulatory cases belonging to active organization.
* `reg:case:read:assigned` – View regulatory cases assigned to consultant.
* `reg:case:read:all` – Administrative oversight across all platform cases.
* `reg:case:assign` – Assign or reallocate consultant to case.
* `reg:case:review` – Annotate files, tag deficiencies, and issue remarks.
* `reg:case:status` – Update case state machine status.
* `reg:quote:generate` – Draft fee quotation for consultancy case.
* `reg:quote:accept` – Client digital approval of fee quotation.

### 2.3 Document Vault Domain (`document`)
* `doc:file:upload` – Upload documents to organization private vault.
* `doc:file:read:own` – Generate pre-signed download URLs for own documents.
* `doc:file:read:shared` – Access documents shared under assigned case.
* `doc:file:verify` – Administrative marking of document as VERIFIED/DEFICIENT.
* `doc:file:delete` – Soft-delete document record.

### 2.4 Catalog & Inventory Domain (`product`, `inventory`)
* `catalog:product:create` – Create new product listing and variant specifications.
* `catalog:product:read:public` – View approved public catalog listings.
* `catalog:product:read:own` – View organization product listings in all states.
* `catalog:product:update:own` – Modify product descriptions, images, and prices.
* `catalog:product:moderate` – Approve, reject, or flag listings on moderation desk.
* `catalog:product:publish` – Toggle active approved product to live store.
* `inventory:stock:update` – Update variant on-hand stock and low-stock alerts.
* `inventory:stock:reserve` – System reservation of stock during checkout.

### 2.5 B2B Wholesale & RFQ Domain (`b2b`, `rfq`)
* `b2b:wholesale:view` – View wholesale bulk price tiers and MOQ brackets.
* `b2b:rfq:create` – Submit multi-product Request for Quotation.
* `b2b:rfq:read:own` – View status of submitted RFQs.
* `b2b:rfq:broadcast` – Receive broadcasted RFQs matching manufacturer licenses.
* `b2b:quote:submit` – Submit binding manufacturer quotation for RFQ.
* `b2b:quote:compare` – Access multi-supplier quote comparison matrix.
* `b2b:po:issue` – Accept quotation and generate Purchase Order.
* `b2b:po:fulfill` – Update production milestones and batch dispatch.

### 2.6 Orders & Payments Domain (`order`, `payment`)
* `order:cart:manage` – Manipulate shopping cart items and quantities.
* `order:checkout:create` – Place B2C retail order with reserved inventory.
* `order:read:own` – View customer personal order history and invoices.
* `order:manage:own` – Seller update of order fulfillment and AWB dispatch.
* `order:manage:all` – Admin oversight and manual order status overrides.
* `payment:process` – Authorize payments through gateway adapters.
* `payment:refund` – Authorize customer refunds and credit notes.

### 2.7 Governance & Audit Domain (`admin`, `audit`)
* `admin:analytics:view` – View executive KPI dashboards and financial metrics.
* `admin:cms:manage` – Create, edit, and publish Knowledge Hub articles.
* `admin:support:manage` – Manage customer support tickets and disputes.
* `admin:audit:view` – Inspect immutable platform security audit logs.
* `admin:config:manage` – Modify platform system configuration and feature flags.
