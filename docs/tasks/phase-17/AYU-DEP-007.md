# AYU-DEP-007 – CI/CD GitHub Actions Build, Test & Lint Pipeline

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** DevOps & Infrastructure Team  
**Primary Deliverables:** GitHub Actions workflows in .github/workflows/  

---

## 1. Executive Summary & Objective

Configure complete GitHub Actions continuous integration and continuous deployment pipelines for monorepo validation and release.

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
| `AYU-DEP-007-01` | Create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request | `DEVOPS` | Implementation, interface wiring, and validation of create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request. |
| `AYU-DEP-007-02` | Configure Turborepo remote caching in GitHub Actions to minimize CI pipeline duration | `DEVOPS` | Implementation, interface wiring, and validation of configure turborepo remote caching in github actions to minimize ci pipeline duration. |
| `AYU-DEP-007-03` | Create .github/workflows/deploy.yml building production Docker images on push to master | `DEVOPS` | Implementation, interface wiring, and validation of create .github/workflows/deploy.yml building production docker images on push to master. |
| `AYU-DEP-007-04` | Configure container registry publishing to GitHub Packages (ghcr.io) with semantic version tags | `DEVOPS` | Implementation, interface wiring, and validation of configure container registry publishing to github packages (ghcr.io) with semantic version tags. |
| `AYU-DEP-007-05` | Test CI pipeline execution asserting sub-5 minute turnaround for PR validation | `DEVOPS` | Implementation, interface wiring, and validation of test ci pipeline execution asserting sub-5 minute turnaround for pr validation. |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-007-01`: Create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-007-02`: Configure Turborepo remote caching in GitHub Actions to minimize CI pipeline duration
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure turborepo remote caching in github actions to minimize ci pipeline duration within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-007-03`: Create .github/workflows/deploy.yml building production Docker images on push to master
- **Area:** `DEVOPS`
- **Objective:** Implement and verify create .github/workflows/deploy.yml building production docker images on push to master within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-007-04`: Configure container registry publishing to GitHub Packages (ghcr.io) with semantic version tags
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure container registry publishing to github packages (ghcr.io) with semantic version tags within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-007-05`: Test CI pipeline execution asserting sub-5 minute turnaround for PR validation
- **Area:** `DEVOPS`
- **Objective:** Implement and verify test ci pipeline execution asserting sub-5 minute turnaround for pr validation within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `.github/workflows/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Pull requests automatically validated against linting, typechecking, and tests
- [ ] Master branch commits build production Docker images and publish to registry
- [ ] `AYU-DEP-007-01`: Create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request fully implemented and verified
- [ ] `AYU-DEP-007-02`: Configure Turborepo remote caching in GitHub Actions to minimize CI pipeline duration fully implemented and verified
- [ ] `AYU-DEP-007-03`: Create .github/workflows/deploy.yml building production Docker images on push to master fully implemented and verified
- [ ] `AYU-DEP-007-04`: Configure container registry publishing to GitHub Packages (ghcr.io) with semantic version tags fully implemented and verified
- [ ] `AYU-DEP-007-05`: Test CI pipeline execution asserting sub-5 minute turnaround for PR validation fully implemented and verified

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
