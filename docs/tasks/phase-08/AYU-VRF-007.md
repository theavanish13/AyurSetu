# AYU-VRF-007 – Public Verified Seller Badge Engine & Expiry Revocation

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Badge engine in apps/api/src/modules/verification/  

---

## 1. Executive Summary & Objective

Implement badging display on product cards and automated background cron revoking badges upon license expiration.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-004`
* `AYU-BE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-007-01` | Implement VerifiedSellerBadge component in packages/ui rendering verified icon, level tooltip, and audit date | `FRONTEND` | Implementation, interface wiring, and validation of implement verifiedsellerbadge component in packages/ui rendering verified icon, level tooltip, and audit date. |
| `AYU-VRF-007-02` | Include verifiedSeller boolean and verifiedLevel in product catalogue API query payloads | `BACKEND` | Implementation, interface wiring, and validation of include verifiedseller boolean and verifiedlevel in product catalogue api query payloads. |
| `AYU-VRF-007-03` | Implement daily BullMQ cron scanning license expiry dates in organizations table | `BACKEND` | Implementation, interface wiring, and validation of implement daily bullmq cron scanning license expiry dates in organizations table. |
| `AYU-VRF-007-04` | Trigger T-30, T-15, and T-7 day warning notifications to seller when license expiry approaches | `BACKEND` | Implementation, interface wiring, and validation of trigger t-30, t-15, and t-7 day warning notifications to seller when license expiry approaches. |
| `AYU-VRF-007-05` | Automatically revoke badge and suspend products on day of expiry (T-0) if renewal is unverified | `BACKEND` | Implementation, interface wiring, and validation of automatically revoke badge and suspend products on day of expiry (t-0) if renewal is unverified. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-007-01`: Implement VerifiedSellerBadge component in packages/ui rendering verified icon, level tooltip, and audit date
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement verifiedsellerbadge component in packages/ui rendering verified icon, level tooltip, and audit date within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-007-02`: Include verifiedSeller boolean and verifiedLevel in product catalogue API query payloads
- **Area:** `BACKEND`
- **Objective:** Implement and verify include verifiedseller boolean and verifiedlevel in product catalogue api query payloads within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-007-03`: Implement daily BullMQ cron scanning license expiry dates in organizations table
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement daily bullmq cron scanning license expiry dates in organizations table within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-007-04`: Trigger T-30, T-15, and T-7 day warning notifications to seller when license expiry approaches
- **Area:** `BACKEND`
- **Objective:** Implement and verify trigger t-30, t-15, and t-7 day warning notifications to seller when license expiry approaches within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-007-05`: Automatically revoke badge and suspend products on day of expiry (T-0) if renewal is unverified
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically revoke badge and suspend products on day of expiry (t-0) if renewal is unverified within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/verification/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Verified badges display on all approved seller listings
- [ ] Expired licenses trigger automated badge revocation and product delisting
- [ ] `AYU-VRF-007-01`: Implement VerifiedSellerBadge component in packages/ui rendering verified icon, level tooltip, and audit date fully implemented and verified
- [ ] `AYU-VRF-007-02`: Include verifiedSeller boolean and verifiedLevel in product catalogue API query payloads fully implemented and verified
- [ ] `AYU-VRF-007-03`: Implement daily BullMQ cron scanning license expiry dates in organizations table fully implemented and verified
- [ ] `AYU-VRF-007-04`: Trigger T-30, T-15, and T-7 day warning notifications to seller when license expiry approaches fully implemented and verified
- [ ] `AYU-VRF-007-05`: Automatically revoke badge and suspend products on day of expiry (T-0) if renewal is unverified fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=apps/api
npm run typecheck
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage.
3. Verify that all file touchpoints exist and conform to repository standards.
