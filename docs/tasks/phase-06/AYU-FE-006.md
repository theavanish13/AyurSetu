# AYU-FE-006 – Centralized API Client & Axios Interceptor Pipeline

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-006`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** API client in packages/utils/src/api-client.ts  

---

## 1. Executive Summary & Objective

Build the centralized, strongly-typed HTTP client in packages/utils with request correlation headers, auth token injection, and silent refresh.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-004`
* `AYU-FE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-006-01` | Implement createApiClient factory configuring base URL, timeout (10s), and default headers | `FRONTEND` | Implementation, interface wiring, and validation of implement createapiclient factory configuring base url, timeout (10s), and default headers. |
| `AYU-FE-006-02` | Implement request interceptor injecting Bearer JWT token and X-Organization-Id header from auth store | `FRONTEND` | Implementation, interface wiring, and validation of implement request interceptor injecting bearer jwt token and x-organization-id header from auth store. |
| `AYU-FE-006-03` | Implement response interceptor handling 401 Unauthorized with silent token refresh and queued request replay | `FRONTEND` | Implementation, interface wiring, and validation of implement response interceptor handling 401 unauthorized with silent token refresh and queued request replay. |
| `AYU-FE-006-04` | Implement response error interceptor transforming API error envelopes into user-friendly toast notifications | `FRONTEND` | Implementation, interface wiring, and validation of implement response error interceptor transforming api error envelopes into user-friendly toast notifications. |
| `AYU-FE-006-05` | Write automated unit tests verifying interceptor queuing and silent token refresh mechanics | `TESTING` | Implementation, interface wiring, and validation of write automated unit tests verifying interceptor queuing and silent token refresh mechanics. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-006-01`: Implement createApiClient factory configuring base URL, timeout (10s), and default headers
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement createapiclient factory configuring base url, timeout (10s), and default headers within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-006-02`: Implement request interceptor injecting Bearer JWT token and X-Organization-Id header from auth store
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement request interceptor injecting bearer jwt token and x-organization-id header from auth store within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-006-03`: Implement response interceptor handling 401 Unauthorized with silent token refresh and queued request replay
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement response interceptor handling 401 unauthorized with silent token refresh and queued request replay within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-006-04`: Implement response error interceptor transforming API error envelopes into user-friendly toast notifications
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement response error interceptor transforming api error envelopes into user-friendly toast notifications within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-006-05`: Write automated unit tests verifying interceptor queuing and silent token refresh mechanics
- **Area:** `TESTING`
- **Objective:** Implement and verify write automated unit tests verifying interceptor queuing and silent token refresh mechanics within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/utils/src/api-client.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] API client automatically attaches credentials and active tenant ID to requests
- [x] Expired sessions refresh silently without disrupting user interaction
- [x] `AYU-FE-006-01`: Implement createApiClient factory configuring base URL, timeout (10s), and default headers fully implemented and verified
- [x] `AYU-FE-006-02`: Implement request interceptor injecting Bearer JWT token and X-Organization-Id header from auth store fully implemented and verified
- [x] `AYU-FE-006-03`: Implement response interceptor handling 401 Unauthorized with silent token refresh and queued request replay fully implemented and verified
- [x] `AYU-FE-006-04`: Implement response error interceptor transforming API error envelopes into user-friendly toast notifications fully implemented and verified
- [x] `AYU-FE-006-05`: Write automated unit tests verifying interceptor queuing and silent token refresh mechanics fully implemented and verified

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
