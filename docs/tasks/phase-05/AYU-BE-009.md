# AYU-BE-009 – Multi-Channel Notification Service (Email, SMS, WhatsApp)

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-009`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Notification module in apps/api/src/modules/notifications/  

---

## 1. Executive Summary & Objective

Implement the notification dispatch service supporting templated emails (Resend/SES), SMS (MSG91), and WhatsApp Cloud API notifications.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-009-01` | Implement NotificationService interface with multi-provider abstraction | `BACKEND` | Implementation, interface wiring, and validation of implement notificationservice interface with multi-provider abstraction. |
| `AYU-BE-009-02` | Implement HTML email templating engine for OTP codes, order confirmations, and regulatory status updates | `BACKEND` | Implementation, interface wiring, and validation of implement html email templating engine for otp codes, order confirmations, and regulatory status updates. |
| `AYU-BE-009-03` | Implement SMS gateway adapter with fallback mechanism for Indian telecom DLT compliance | `BACKEND` | Implementation, interface wiring, and validation of implement sms gateway adapter with fallback mechanism for indian telecom dlt compliance. |
| `AYU-BE-009-04` | Implement WhatsApp Cloud API interface for order tracking links and regulatory SLA urgent reminders | `BACKEND` | Implementation, interface wiring, and validation of implement whatsapp cloud api interface for order tracking links and regulatory sla urgent reminders. |
| `AYU-BE-009-05` | Implement user notification preference checks respecting opt-outs for marketing communications | `BACKEND` | Implementation, interface wiring, and validation of implement user notification preference checks respecting opt-outs for marketing communications. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-009-01`: Implement NotificationService interface with multi-provider abstraction
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement notificationservice interface with multi-provider abstraction within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-009-02`: Implement HTML email templating engine for OTP codes, order confirmations, and regulatory status updates
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement html email templating engine for otp codes, order confirmations, and regulatory status updates within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-009-03`: Implement SMS gateway adapter with fallback mechanism for Indian telecom DLT compliance
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement sms gateway adapter with fallback mechanism for indian telecom dlt compliance within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-009-04`: Implement WhatsApp Cloud API interface for order tracking links and regulatory SLA urgent reminders
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement whatsapp cloud api interface for order tracking links and regulatory sla urgent reminders within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-009-05`: Implement user notification preference checks respecting opt-outs for marketing communications
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement user notification preference checks respecting opt-outs for marketing communications within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/notifications/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Templated notifications render cleanly on desktop and mobile clients
- [x] DLT template registration parameters supported for Indian statutory SMS
- [x] `AYU-BE-009-01`: Implement NotificationService interface with multi-provider abstraction fully implemented and verified
- [x] `AYU-BE-009-02`: Implement HTML email templating engine for OTP codes, order confirmations, and regulatory status updates fully implemented and verified
- [x] `AYU-BE-009-03`: Implement SMS gateway adapter with fallback mechanism for Indian telecom DLT compliance fully implemented and verified
- [x] `AYU-BE-009-04`: Implement WhatsApp Cloud API interface for order tracking links and regulatory SLA urgent reminders fully implemented and verified
- [x] `AYU-BE-009-05`: Implement user notification preference checks respecting opt-outs for marketing communications fully implemented and verified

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
