# AyurSetu Architecture – Role-Permission Mapping Matrix

**Document ID:** `AYU-ARC-005`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Master Access Control Matrix

`Legend: [✓] Allowed | [-] Denied | [Own] Restricted to own tenant resource | [Asg] Restricted to assigned case`

| Permission Identifier | SUPER_ADMIN | ADMIN | REG_ADMIN | VERIF_OFFICER | PROD_MOD | SELLER_OWNER | SELLER_STAFF | DISTRIBUTOR | CONSULTANT | CUSTOMER |
|---|---|---|---|---|---|---|---|---|---|---|
| `auth:user:suspend` | ✓ | ✓ | - | - | - | - | - | - | - | - |
| `org:tenant:verify` | ✓ | ✓ | - | ✓ | - | - | - | - | - | - |
| `org:member:manage` | ✓ | ✓ | - | - | - | Own | - | Own | - | - |
| `reg:service:manage` | ✓ | - | ✓ | - | - | - | - | - | - | - |
| `reg:case:create` | ✓ | - | - | - | - | Own | - | - | - | - |
| `reg:case:assign` | ✓ | ✓ | ✓ | - | - | - | - | - | - | - |
| `reg:case:review` | ✓ | - | ✓ | - | - | - | - | - | Asg | - |
| `reg:quote:generate`| ✓ | - | ✓ | - | - | - | - | - | Asg | - |
| `reg:quote:accept` | - | - | - | - | - | Own | - | - | - | - |
| `doc:file:verify` | ✓ | ✓ | - | ✓ | - | - | - | - | - | - |
| `catalog:product:create` | ✓ | - | - | - | - | Own | Own | - | - | - |
| `catalog:product:moderate`| ✓ | - | - | - | ✓ | - | - | - | - | - |
| `catalog:product:publish` | ✓ | - | - | - | - | Own | - | - | - | - |
| `b2b:wholesale:view` | ✓ | ✓ | - | - | - | Own | Own | ✓ | - | - |
| `b2b:rfq:create` | ✓ | - | - | - | - | - | - | ✓ | - | - |
| `b2b:quote:submit` | - | - | - | - | - | Own | Own | - | - | - |
| `b2b:po:issue` | - | - | - | - | - | - | - | ✓ | - | - |
| `order:checkout:create` | - | - | - | - | - | - | - | - | - | ✓ |
| `order:manage:own` | ✓ | - | - | - | - | Own | Own | - | - | - |
| `payment:refund` | ✓ | ✓ | - | - | - | - | - | - | - | - |
| `admin:audit:view` | ✓ | ✓ | - | - | - | - | - | - | - | - |
| `admin:config:manage` | ✓ | - | - | - | - | - | - | - | - | - |
