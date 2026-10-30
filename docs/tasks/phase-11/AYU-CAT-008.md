# AYU-CAT-008 – Product Search Indexing & Meilisearch Integration

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Search service in apps/api/src/modules/search/  

---

## 1. Executive Summary & Objective

Implement fast typo-tolerant search indexing using PostgreSQL Full-Text Search / Meilisearch across categories and Latin names.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-002`
* `AYU-DB-009`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-008-01` | Implement SearchService with searchable attributes: title, sanskritName, botanicalNames, category, brand | `BACKEND` | Implementation, interface wiring, and validation of implement searchservice with searchable attributes: title, sanskritname, botanicalnames, category, brand. |
| `AYU-CAT-008-02` | Configure filterable facets: categoryId, verifiedLevel, priceRange, isScheduleE1, dosageForm | `BACKEND` | Implementation, interface wiring, and validation of configure filterable facets: categoryid, verifiedlevel, pricerange, isschedulee1, dosageform. |
| `AYU-CAT-008-03` | Implement automated search index synchronization on product create, update, and status change events | `BACKEND` | Implementation, interface wiring, and validation of implement automated search index synchronization on product create, update, and status change events. |
| `AYU-CAT-008-04` | Implement instant search suggestions API (/search/suggestions?q=ashwa) with sub-20ms latency | `BACKEND` | Implementation, interface wiring, and validation of implement instant search suggestions api (/search/suggestions?q=ashwa) with sub-20ms latency. |
| `AYU-CAT-008-05` | Write tests verifying search query precision and facet filtering accuracy | `TESTING` | Implementation, interface wiring, and validation of write tests verifying search query precision and facet filtering accuracy. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-008-01`: Implement SearchService with searchable attributes: title, sanskritName, botanicalNames, category, brand
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement searchservice with searchable attributes: title, sanskritname, botanicalnames, category, brand within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-008-02`: Configure filterable facets: categoryId, verifiedLevel, priceRange, isScheduleE1, dosageForm
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure filterable facets: categoryid, verifiedlevel, pricerange, isschedulee1, dosageform within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-008-03`: Implement automated search index synchronization on product create, update, and status change events
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement automated search index synchronization on product create, update, and status change events within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-008-04`: Implement instant search suggestions API (/search/suggestions?q=ashwa) with sub-20ms latency
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement instant search suggestions api (/search/suggestions?q=ashwa) with sub-20ms latency within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-008-05`: Write tests verifying search query precision and facet filtering accuracy
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying search query precision and facet filtering accuracy within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/search/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Search delivers accurate results across Sanskrit terms, Latin binomials, and commercial brand names
- [ ] Query response time is sub-20ms
- [ ] `AYU-CAT-008-01`: Implement SearchService with searchable attributes: title, sanskritName, botanicalNames, category, brand fully implemented and verified
- [ ] `AYU-CAT-008-02`: Configure filterable facets: categoryId, verifiedLevel, priceRange, isScheduleE1, dosageForm fully implemented and verified
- [ ] `AYU-CAT-008-03`: Implement automated search index synchronization on product create, update, and status change events fully implemented and verified
- [ ] `AYU-CAT-008-04`: Implement instant search suggestions API (/search/suggestions?q=ashwa) with sub-20ms latency fully implemented and verified
- [ ] `AYU-CAT-008-05`: Write tests verifying search query precision and facet filtering accuracy fully implemented and verified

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
