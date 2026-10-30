# AYU-DOC-004 – In-Browser Secure PDF Previewer

**Phase:** Phase 10 – Centralized Document Management  
**Task ID:** `AYU-DOC-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** PDF viewer in packages/ui/src/components/PdfViewer.tsx  

---

## 1. Executive Summary & Objective

Implement an accessible in-browser PDF viewer in @ayursetu/ui with zoom, rotation, page navigation, and download controls.

This task is part of **Phase 10 (Centralized Document Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-004`
* `AYU-DOC-002`

### Downstream Dependents:
* Subsequent tasks in Phase 10 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DOC-004-01` | Integrate react-pdf or PDF.js wrapper in packages/ui/src/components/PdfViewer.tsx | `FRONTEND` | Implementation, interface wiring, and validation of integrate react-pdf or pdf.js wrapper in packages/ui/src/components/pdfviewer.tsx. |
| `AYU-DOC-004-02` | Implement toolbar controls: Zoom In/Out, Fit to Width, Rotate 90°, Next/Previous Page, Page Indicator | `FRONTEND` | Implementation, interface wiring, and validation of implement toolbar controls: zoom in/out, fit to width, rotate 90°, next/previous page, page indicator. |
| `AYU-DOC-004-03` | Implement secure blob URL streaming preventing browser caching of confidential certificates | `FRONTEND` | Implementation, interface wiring, and validation of implement secure blob url streaming preventing browser caching of confidential certificates. |
| `AYU-DOC-004-04` | Add loading spinner and graceful error fallback if PDF is corrupt or unreadable | `FRONTEND` | Implementation, interface wiring, and validation of add loading spinner and graceful error fallback if pdf is corrupt or unreadable. |
| `AYU-DOC-004-05` | Test PDF rendering across desktop, tablet, and mobile browsers | `TESTING` | Implementation, interface wiring, and validation of test pdf rendering across desktop, tablet, and mobile browsers. |

### Subtask Implementation Deep Dive:
#### `AYU-DOC-004-01`: Integrate react-pdf or PDF.js wrapper in packages/ui/src/components/PdfViewer.tsx
- **Area:** `FRONTEND`
- **Objective:** Implement and verify integrate react-pdf or pdf.js wrapper in packages/ui/src/components/pdfviewer.tsx within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-004-02`: Implement toolbar controls: Zoom In/Out, Fit to Width, Rotate 90°, Next/Previous Page, Page Indicator
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement toolbar controls: zoom in/out, fit to width, rotate 90°, next/previous page, page indicator within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-004-03`: Implement secure blob URL streaming preventing browser caching of confidential certificates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement secure blob url streaming preventing browser caching of confidential certificates within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-004-04`: Add loading spinner and graceful error fallback if PDF is corrupt or unreadable
- **Area:** `FRONTEND`
- **Objective:** Implement and verify add loading spinner and graceful error fallback if pdf is corrupt or unreadable within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DOC-004-05`: Test PDF rendering across desktop, tablet, and mobile browsers
- **Area:** `TESTING`
- **Objective:** Implement and verify test pdf rendering across desktop, tablet, and mobile browsers within the Centralized Document Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/src/components/PdfViewer.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] PDFs render crisply inside web and admin applications without requiring external viewer plugins
- [ ] Security controls prevent unauthorized local caching
- [ ] `AYU-DOC-004-01`: Integrate react-pdf or PDF.js wrapper in packages/ui/src/components/PdfViewer.tsx fully implemented and verified
- [ ] `AYU-DOC-004-02`: Implement toolbar controls: Zoom In/Out, Fit to Width, Rotate 90°, Next/Previous Page, Page Indicator fully implemented and verified
- [ ] `AYU-DOC-004-03`: Implement secure blob URL streaming preventing browser caching of confidential certificates fully implemented and verified
- [ ] `AYU-DOC-004-04`: Add loading spinner and graceful error fallback if PDF is corrupt or unreadable fully implemented and verified
- [ ] `AYU-DOC-004-05`: Test PDF rendering across desktop, tablet, and mobile browsers fully implemented and verified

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
