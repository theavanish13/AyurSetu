# AYU-ADM-009 – CMS, Knowledge Base & Classical Pharmacopeia Management

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-009`  
**Status:** `BACKLOG`  
**Priority:** `MEDIUM`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** CMS module in apps/admin/src/features/cms/ and apps/web/src/features/knowledge/  

---

## 1. Executive Summary & Objective

Implement content management for classical Ayurvedic pharmacopeia references, statutory notices, FAQs, and articles.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-009-01` | Implement CMSArticle editor with markdown/rich-text support, SEO meta tags, and category tagging | `FRONTEND` | Implementation, interface wiring, and validation of implement cmsarticle editor with markdown/rich-text support, seo meta tags, and category tagging. |
| `AYU-ADM-009-02` | Implement ClassicalReferenceManager allowing admin to curate Samhita citations, chapters, and slokas | `FRONTEND` | Implementation, interface wiring, and validation of implement classicalreferencemanager allowing admin to curate samhita citations, chapters, and slokas. |
| `AYU-ADM-009-03` | Implement StatutoryCircularsPublisher publishing Ministry of AYUSH notifications and legal updates | `FRONTEND` | Implementation, interface wiring, and validation of implement statutorycircularspublisher publishing ministry of ayush notifications and legal updates. |
| `AYU-ADM-009-04` | Build public KnowledgeBase in apps/web displaying searchable regulatory guides and pharmacopeia terms | `FRONTEND` | Implementation, interface wiring, and validation of build public knowledgebase in apps/web displaying searchable regulatory guides and pharmacopeia terms. |
| `AYU-ADM-009-05` | Write tests verifying CMS content publishing and public rendering | `TESTING` | Implementation, interface wiring, and validation of write tests verifying cms content publishing and public rendering. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-009-01`: Implement CMSArticle editor with markdown/rich-text support, SEO meta tags, and category tagging
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement cmsarticle editor with markdown/rich-text support, seo meta tags, and category tagging within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-009-02`: Implement ClassicalReferenceManager allowing admin to curate Samhita citations, chapters, and slokas
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement classicalreferencemanager allowing admin to curate samhita citations, chapters, and slokas within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-009-03`: Implement StatutoryCircularsPublisher publishing Ministry of AYUSH notifications and legal updates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement statutorycircularspublisher publishing ministry of ayush notifications and legal updates within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-009-04`: Build public KnowledgeBase in apps/web displaying searchable regulatory guides and pharmacopeia terms
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build public knowledgebase in apps/web displaying searchable regulatory guides and pharmacopeia terms within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-009-05`: Write tests verifying CMS content publishing and public rendering
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying cms content publishing and public rendering within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/cms/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Pharmacopeia citations and statutory notices manageable from admin console
- [ ] Public knowledge base renders published articles with SEO tags
- [ ] `AYU-ADM-009-01`: Implement CMSArticle editor with markdown/rich-text support, SEO meta tags, and category tagging fully implemented and verified
- [ ] `AYU-ADM-009-02`: Implement ClassicalReferenceManager allowing admin to curate Samhita citations, chapters, and slokas fully implemented and verified
- [ ] `AYU-ADM-009-03`: Implement StatutoryCircularsPublisher publishing Ministry of AYUSH notifications and legal updates fully implemented and verified
- [ ] `AYU-ADM-009-04`: Build public KnowledgeBase in apps/web displaying searchable regulatory guides and pharmacopeia terms fully implemented and verified
- [ ] `AYU-ADM-009-05`: Write tests verifying CMS content publishing and public rendering fully implemented and verified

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
