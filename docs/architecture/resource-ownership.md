# AyurSetu Architecture – Resource Ownership & Tenant Isolation Rules

**Document ID:** `AYU-ARC-006`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Multi-Tenant Data Isolation Standard

AyurSetu utilizes a **shared-database, isolated-schema tenancy model**. All enterprise entities enforce tenant boundaries through indexed foreign keys.

### 1.1 Mandatory Tenancy Attributes
Every tenant-scoped table MUST include:
```prisma
organizationId String    @map("organization_id")
organization   Organization @relation(fields: [organizationId], references: [id])
createdById    String?   @map("created_by_id")
deletedAt      DateTime? @map("deleted_at")
```

---

## 2. Ownership Verification Guard Pipeline

All protected routes execute a 3-step guard evaluation sequence in NestJS:

```mermaid
flowchart LR
    Req[Incoming HTTP Request] --> G1[JwtAuthGuard<br/>Validates Token & Signature]
    G1 --> G2[OrganizationTenancyGuard<br/>Validates X-Organization-Id]
    G2 --> G3[PermissionsGuard<br/>Validates @RequirePermissions]
    G3 --> G4[ResourceOwnershipGuard<br/>Validates Entity.organizationId == Context]
    G4 --> Route[Execute Controller Handler]
```

1. **JwtAuthGuard:** Validates token signature, expiration, and extracts `sub` (User ID) and `platformRole`.
2. **OrganizationTenancyGuard:** Reads `X-Organization-Id` header. Verifies user is an active member in `OrganizationMember` table.
3. **PermissionsGuard:** Verifies active role has requested atomic permission.
4. **ResourceOwnershipGuard:** Intercepts resource mutations (`PATCH`, `DELETE`, sensitive `GET`) and executes database query verifying `entity.organizationId == request.user.activeOrganizationId`.

---

## 3. Cross-Tenant Delegation Rules

Controlled cross-tenant data sharing is permitted only in three explicit scenarios:

1. **Consultant Case Assignment:** When an admin assigns a Consultant to Case `AS-REG-YYYY-XXXX`, a `CaseAssignment` record grants read/remark access to the client's linked documents for that specific case only.
2. **Wholesale Supplier RFQ Broadcast:** When a distributor submits an RFQ, matching manufacturers receive a sanitized view of items and batch targets. The distributor's internal business documents remain private.
3. **Loan License Host Manufacturer Coordination:** A brand owner applying for a Loan License can link a verified host manufacturer's Form 25D license reference without exposing the host manufacturer's financial or private records.
