# AYU-ADM-010 – Immutable Audit Log Explorer UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-010`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Audit explorer in apps/admin/src/features/audit/  

---

## 1. Executive Summary & Objective

Build the forensic audit trail explorer allowing security officers to filter, search, and inspect chronological system mutations.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-010`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-010-01` | Implement AuditLogTable with filters by actorId, action, targetResource, date range, and IP address | `FRONTEND` | Implementation, interface wiring, and validation of implement auditlogtable with filters by actorid, action, targetresource, date range, and ip address. |
| `AYU-ADM-010-02` | Build JsonDiffModal displaying side-by-side colorized diff (previousState vs newState) for mutated records | `FRONTEND` | Implementation, interface wiring, and validation of build jsondiffmodal displaying side-by-side colorized diff (previousstate vs newstate) for mutated records. |
| `AYU-ADM-010-03` | Implement tamper-evident cryptographic hash verification ensuring audit records are unaltered | `BACKEND` | Implementation, interface wiring, and validation of implement tamper-evident cryptographic hash verification ensuring audit records are unaltered. |
| `AYU-ADM-010-04` | Provide CSV/JSON export of filtered audit logs for statutory compliance audits | `FRONTEND` | Implementation, interface wiring, and validation of provide csv/json export of filtered audit logs for statutory compliance audits. |
| `AYU-ADM-010-05` | Write tests asserting that audit log explorer filters return accurate matching records | `TESTING` | Implementation, interface wiring, and validation of write tests asserting that audit log explorer filters return accurate matching records. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-010-01`: Implement AuditLogTable with filters by actorId, action, targetResource, date range, and IP address
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement auditlogtable with filters by actorid, action, targetresource, date range, and ip address within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-010-02`: Build JsonDiffModal displaying side-by-side colorized diff (previousState vs newState) for mutated records
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build jsondiffmodal displaying side-by-side colorized diff (previousstate vs newstate) for mutated records within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-010-03`: Implement tamper-evident cryptographic hash verification ensuring audit records are unaltered
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement tamper-evident cryptographic hash verification ensuring audit records are unaltered within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-010-04`: Provide CSV/JSON export of filtered audit logs for statutory compliance audits
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide csv/json export of filtered audit logs for statutory compliance audits within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-010-05`: Write tests asserting that audit log explorer filters return accurate matching records
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests asserting that audit log explorer filters return accurate matching records within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/audit/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Security officers can explore complete forensic history with JSON diff visualization
- [ ] Audit trail verified as tamper-evident and exportable
- [ ] `AYU-ADM-010-01`: Implement AuditLogTable with filters by actorId, action, targetResource, date range, and IP address fully implemented and verified
- [ ] `AYU-ADM-010-02`: Build JsonDiffModal displaying side-by-side colorized diff (previousState vs newState) for mutated records fully implemented and verified
- [ ] `AYU-ADM-010-03`: Implement tamper-evident cryptographic hash verification ensuring audit records are unaltered fully implemented and verified
- [ ] `AYU-ADM-010-04`: Provide CSV/JSON export of filtered audit logs for statutory compliance audits fully implemented and verified
- [ ] `AYU-ADM-010-05`: Write tests asserting that audit log explorer filters return accurate matching records fully implemented and verified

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
