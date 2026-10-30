# AYU-DEP-004 – SSL/TLS Certificate Provisioning & Security Headers

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** SSL configuration in nginx/ssl.conf  

---

## 1. Executive Summary & Objective

Configure automated SSL certificate provisioning via Let's Encrypt / Certbot and enforce A+ SSL Labs rating.

This task is part of **Phase 17 (Technical Completion & Deployment Preparation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DEP-002`

### Downstream Dependents:
* Subsequent tasks in Phase 17 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DEP-004-01` | Configure Certbot container in Docker Compose with automated certificate renewal cron | `DEVOPS` | Implementation, interface wiring, and validation of configure certbot container in docker compose with automated certificate renewal cron. |
| `AYU-DEP-004-02` | Enforce TLS 1.3 and high-strength cipher suites in Nginx configuration | `DEVOPS` | Implementation, interface wiring, and validation of enforce tls 1.3 and high-strength cipher suites in nginx configuration. |
| `AYU-DEP-004-03` | Configure automatic HTTP-to-HTTPS 301 redirection | `DEVOPS` | Implementation, interface wiring, and validation of configure automatic http-to-https 301 redirection. |
| `AYU-DEP-004-04` | Configure CAA DNS records and OCSP stapling | `DEVOPS` | Implementation, interface wiring, and validation of configure caa dns records and ocsp stapling. |
| `AYU-DEP-004-05` | Verify SSL configuration achieves A+ rating on SSL Labs test criteria | `SECURITY` | Implementation, interface wiring, and validation of verify ssl configuration achieves a+ rating on ssl labs test criteria. |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-004-01`: Configure Certbot container in Docker Compose with automated certificate renewal cron
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure certbot container in docker compose with automated certificate renewal cron within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-004-02`: Enforce TLS 1.3 and high-strength cipher suites in Nginx configuration
- **Area:** `DEVOPS`
- **Objective:** Implement and verify enforce tls 1.3 and high-strength cipher suites in nginx configuration within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-004-03`: Configure automatic HTTP-to-HTTPS 301 redirection
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure automatic http-to-https 301 redirection within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-004-04`: Configure CAA DNS records and OCSP stapling
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure caa dns records and ocsp stapling within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-004-05`: Verify SSL configuration achieves A+ rating on SSL Labs test criteria
- **Area:** `SECURITY`
- **Objective:** Implement and verify verify ssl configuration achieves a+ rating on ssl labs test criteria within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `nginx/ssl.conf`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] SSL certificates provisioned and auto-renewed
- [ ] Nginx scores A+ on SSL security standards
- [ ] `AYU-DEP-004-01`: Configure Certbot container in Docker Compose with automated certificate renewal cron fully implemented and verified
- [ ] `AYU-DEP-004-02`: Enforce TLS 1.3 and high-strength cipher suites in Nginx configuration fully implemented and verified
- [ ] `AYU-DEP-004-03`: Configure automatic HTTP-to-HTTPS 301 redirection fully implemented and verified
- [ ] `AYU-DEP-004-04`: Configure CAA DNS records and OCSP stapling fully implemented and verified
- [ ] `AYU-DEP-004-05`: Verify SSL configuration achieves A+ rating on SSL Labs test criteria fully implemented and verified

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
