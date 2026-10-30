# AYU-TST-004 – High-Concurrency Load Testing (k6 / Artillery)

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Load testing scripts in tests/load/  

---

## 1. Executive Summary & Objective

Conduct stress and load testing simulating peak traffic, concurrent checkouts, and inventory race conditions.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-004`
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-004-01` | Create k6 load testing scripts simulating 5,000 concurrent browsing users on public marketplace | `TESTING` | Implementation, interface wiring, and validation of create k6 load testing scripts simulating 5,000 concurrent browsing users on public marketplace. |
| `AYU-TST-004-02` | Create checkout spike test simulating 500 concurrent buyers attempting to purchase limited-stock inventory (10 units) | `TESTING` | Implementation, interface wiring, and validation of create checkout spike test simulating 500 concurrent buyers attempting to purchase limited-stock inventory (10 units). |
| `AYU-TST-004-03` | Verify that Redis distributed locking (Redlock) prevents overselling with zero negative stock occurrences | `TESTING` | Implementation, interface wiring, and validation of verify that redis distributed locking (redlock) prevents overselling with zero negative stock occurrences. |
| `AYU-TST-004-04` | Benchmark API response latency under load, asserting p95 response time < 250ms for read endpoints | `TESTING` | Implementation, interface wiring, and validation of benchmark api response latency under load, asserting p95 response time < 250ms for read endpoints. |
| `AYU-TST-004-05` | Identify database connection pool bottlenecks and optimize connection sizing | `TESTING` | Implementation, interface wiring, and validation of identify database connection pool bottlenecks and optimize connection sizing. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-004-01`: Create k6 load testing scripts simulating 5,000 concurrent browsing users on public marketplace
- **Area:** `TESTING`
- **Objective:** Implement and verify create k6 load testing scripts simulating 5,000 concurrent browsing users on public marketplace within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-004-02`: Create checkout spike test simulating 500 concurrent buyers attempting to purchase limited-stock inventory (10 units)
- **Area:** `TESTING`
- **Objective:** Implement and verify create checkout spike test simulating 500 concurrent buyers attempting to purchase limited-stock inventory (10 units) within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-004-03`: Verify that Redis distributed locking (Redlock) prevents overselling with zero negative stock occurrences
- **Area:** `TESTING`
- **Objective:** Implement and verify verify that redis distributed locking (redlock) prevents overselling with zero negative stock occurrences within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-004-04`: Benchmark API response latency under load, asserting p95 response time < 250ms for read endpoints
- **Area:** `TESTING`
- **Objective:** Implement and verify benchmark api response latency under load, asserting p95 response time < 250ms for read endpoints within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-004-05`: Identify database connection pool bottlenecks and optimize connection sizing
- **Area:** `TESTING`
- **Objective:** Implement and verify identify database connection pool bottlenecks and optimize connection sizing within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `tests/load/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Zero overselling under high concurrency; Redis stock locks hold reliably
- [ ] p95 response time remains below 250ms under 5,000 concurrent simulated users
- [ ] `AYU-TST-004-01`: Create k6 load testing scripts simulating 5,000 concurrent browsing users on public marketplace fully implemented and verified
- [ ] `AYU-TST-004-02`: Create checkout spike test simulating 500 concurrent buyers attempting to purchase limited-stock inventory (10 units) fully implemented and verified
- [ ] `AYU-TST-004-03`: Verify that Redis distributed locking (Redlock) prevents overselling with zero negative stock occurrences fully implemented and verified
- [ ] `AYU-TST-004-04`: Benchmark API response latency under load, asserting p95 response time < 250ms for read endpoints fully implemented and verified
- [ ] `AYU-TST-004-05`: Identify database connection pool bottlenecks and optimize connection sizing fully implemented and verified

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
