# AYU-DEP-002 – Docker Compose Production Orchestration & Nginx Reverse Proxy

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** DevOps & Infrastructure Team  
**Primary Deliverables:** Production Compose in docker-compose.prod.yml and nginx/nginx.conf  

---

## 1. Executive Summary & Objective

Configure docker-compose.prod.yml with PostgreSQL 16, Redis 7, Nginx reverse proxy, SSL termination, and rate limiting.

This task is part of **Phase 17 (Technical Completion & Deployment Preparation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DEP-001`

### Downstream Dependents:
* Subsequent tasks in Phase 17 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DEP-002-01` | Create docker-compose.prod.yml orchestrating API, Web, Admin, PostgreSQL, Redis, and Nginx | `DEVOPS` | Implementation, interface wiring, and validation of create docker-compose.prod.yml orchestrating api, web, admin, postgresql, redis, and nginx. |
| `AYU-DEP-002-02` | Configure nginx.conf with reverse proxy routing: /api -> API:4000; /admin -> Admin:3001; / -> Web:3000 | `DEVOPS` | Implementation, interface wiring, and validation of configure nginx.conf with reverse proxy routing: /api -> api:4000; /admin -> admin:3001; / -> web:3000. |
| `AYU-DEP-002-03` | Configure Nginx security headers: CSP, HSTS, X-Content-Type-Options, X-Frame-Options | `DEVOPS` | Implementation, interface wiring, and validation of configure nginx security headers: csp, hsts, x-content-type-options, x-frame-options. |
| `AYU-DEP-002-04` | Configure Nginx rate limiting: 100 req/min for general API, 10 req/min for auth and payment endpoints | `DEVOPS` | Implementation, interface wiring, and validation of configure nginx rate limiting: 100 req/min for general api, 10 req/min for auth and payment endpoints. |
| `AYU-DEP-002-05` | Configure Gzip and Brotli compression for static frontend assets | `DEVOPS` | Implementation, interface wiring, and validation of configure gzip and brotli compression for static frontend assets. |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-002-01`: Create docker-compose.prod.yml orchestrating API, Web, Admin, PostgreSQL, Redis, and Nginx
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create docker-compose.prod.yml orchestrating api, web, admin, postgresql, redis, and nginx within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-002-02`: Configure nginx.conf with reverse proxy routing: /api -> API:4000; /admin -> Admin:3001; / -> Web:3000
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure nginx.conf with reverse proxy routing: /api -> api:4000; /admin -> admin:3001; / -> web:3000 within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-002-03`: Configure Nginx security headers: CSP, HSTS, X-Content-Type-Options, X-Frame-Options
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure nginx security headers: csp, hsts, x-content-type-options, x-frame-options within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-002-04`: Configure Nginx rate limiting: 100 req/min for general API, 10 req/min for auth and payment endpoints
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure nginx rate limiting: 100 req/min for general api, 10 req/min for auth and payment endpoints within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-002-05`: Configure Gzip and Brotli compression for static frontend assets
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure gzip and brotli compression for static frontend assets within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docker-compose.prod.yml`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Complete stack boots cleanly via docker-compose -f docker-compose.prod.yml up -d
- [ ] Nginx routes traffic securely with SSL headers and rate limiting
- [ ] `AYU-DEP-002-01`: Create docker-compose.prod.yml orchestrating API, Web, Admin, PostgreSQL, Redis, and Nginx fully implemented and verified
- [ ] `AYU-DEP-002-02`: Configure nginx.conf with reverse proxy routing: /api -> API:4000; /admin -> Admin:3001; / -> Web:3000 fully implemented and verified
- [ ] `AYU-DEP-002-03`: Configure Nginx security headers: CSP, HSTS, X-Content-Type-Options, X-Frame-Options fully implemented and verified
- [ ] `AYU-DEP-002-04`: Configure Nginx rate limiting: 100 req/min for general API, 10 req/min for auth and payment endpoints fully implemented and verified
- [ ] `AYU-DEP-002-05`: Configure Gzip and Brotli compression for static frontend assets fully implemented and verified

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
