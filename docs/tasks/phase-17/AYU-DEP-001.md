# AYU-DEP-001 – Production Multi-Stage Dockerfile Builds (Web, Admin, API)

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** DevOps & Infrastructure Team  
**Primary Deliverables:** Dockerfiles in apps/api/Dockerfile, apps/web/Dockerfile, and apps/admin/Dockerfile  

---

## 1. Executive Summary & Objective

Build optimized, minimal multi-stage Dockerfiles for all three applications with Node.js LTS, Alpine base, and non-root users.

This task is part of **Phase 17 (Technical Completion & Deployment Preparation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-TST-009`

### Downstream Dependents:
* Subsequent tasks in Phase 17 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DEP-001-01` | Create apps/api/Dockerfile with multi-stage build: deps, builder, runner using node:20-alpine | `DEVOPS` | Implementation, interface wiring, and validation of create apps/api/dockerfile with multi-stage build: deps, builder, runner using node:20-alpine. |
| `AYU-DEP-001-02` | Create apps/web/Dockerfile with Next.js standalone output mode and asset optimization | `DEVOPS` | Implementation, interface wiring, and validation of create apps/web/dockerfile with next.js standalone output mode and asset optimization. |
| `AYU-DEP-001-03` | Create apps/admin/Dockerfile with Next.js standalone output mode | `DEVOPS` | Implementation, interface wiring, and validation of create apps/admin/dockerfile with next.js standalone output mode. |
| `AYU-DEP-001-04` | Configure non-root node user in all containers to ensure security compliance | `DEVOPS` | Implementation, interface wiring, and validation of configure non-root node user in all containers to ensure security compliance. |
| `AYU-DEP-001-05` | Verify image sizes (< 180MB for API, < 150MB for frontends) and run vulnerability scans with Trivy | `DEVOPS` | Implementation, interface wiring, and validation of verify image sizes (< 180mb for api, < 150mb for frontends) and run vulnerability scans with trivy. |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-001-01`: Create apps/api/Dockerfile with multi-stage build: deps, builder, runner using node:20-alpine
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create apps/api/dockerfile with multi-stage build: deps, builder, runner using node:20-alpine within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-001-02`: Create apps/web/Dockerfile with Next.js standalone output mode and asset optimization
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create apps/web/dockerfile with next.js standalone output mode and asset optimization within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-001-03`: Create apps/admin/Dockerfile with Next.js standalone output mode
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create apps/admin/dockerfile with next.js standalone output mode within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-001-04`: Configure non-root node user in all containers to ensure security compliance
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure non-root node user in all containers to ensure security compliance within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-001-05`: Verify image sizes (< 180MB for API, < 150MB for frontends) and run vulnerability scans with Trivy
- **Area:** `DEVOPS`
- **Objective:** Implement and verify verify image sizes (< 180mb for api, < 150mb for frontends) and run vulnerability scans with trivy within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/Dockerfile`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] All 3 containers build cleanly using multi-stage builds and run as non-root
- [ ] Production image sizes optimized under 180MB
- [ ] `AYU-DEP-001-01`: Create apps/api/Dockerfile with multi-stage build: deps, builder, runner using node:20-alpine fully implemented and verified
- [ ] `AYU-DEP-001-02`: Create apps/web/Dockerfile with Next.js standalone output mode and asset optimization fully implemented and verified
- [ ] `AYU-DEP-001-03`: Create apps/admin/Dockerfile with Next.js standalone output mode fully implemented and verified
- [ ] `AYU-DEP-001-04`: Configure non-root node user in all containers to ensure security compliance fully implemented and verified
- [ ] `AYU-DEP-001-05`: Verify image sizes (< 180MB for API, < 150MB for frontends) and run vulnerability scans with Trivy fully implemented and verified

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
