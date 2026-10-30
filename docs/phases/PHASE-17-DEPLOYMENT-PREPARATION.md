# PHASE 17 – Technical Completion & Deployment Preparation

**Phase Number:** 17  
**Status:** BACKLOG  
**Focus Areas:** DEVOPS, DOCUMENTATION, TESTING, BACKEND  

---

## 1. Phase Overview & Objectives

This phase prepares the entire AyurSetu monorepo for production deployment. It delivers multi-stage production Dockerfiles (Web, Admin, API), production Docker Compose orchestration with Nginx reverse proxy, automated database migration pipelines, Prometheus/Grafana observability, automated backup runbooks, and handover documentation.

---

## 2. Parallel Development Strategy

* **Containerization & CI/CD First:** Production Dockerfiles and GitHub Actions build workflows are validated on staging environments.
* **Operations & Runbooks:** Operational playbooks, disaster recovery runbooks, and SLA monitoring are authored in parallel with deployment rehearsals.

---

## 3. Tasks & Subtasks Breakdown

### AYU-DEP-001 – Production Multi-Stage Dockerfile Builds (Web, Admin, API)

**Description:** Build optimized, minimal multi-stage Dockerfiles for all three applications with Node.js LTS, Alpine base, and non-root users.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-TST-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-001-01 | Create apps/api/Dockerfile with multi-stage build: deps, builder, runner using node:20-alpine | DEVOPS |
| AYU-DEP-001-02 | Create apps/web/Dockerfile with Next.js standalone output mode and asset optimization | DEVOPS |
| AYU-DEP-001-03 | Create apps/admin/Dockerfile with Next.js standalone output mode | DEVOPS |
| AYU-DEP-001-04 | Configure non-root node user in all containers to ensure security compliance | DEVOPS |
| AYU-DEP-001-05 | Verify image sizes (< 180MB for API, < 150MB for frontends) and run vulnerability scans with Trivy | DEVOPS |

**Acceptance Criteria:**
* All 3 containers build cleanly using multi-stage builds and run as non-root
* Production image sizes optimized under 180MB

**Deliverables:**
* Dockerfiles in apps/api/Dockerfile, apps/web/Dockerfile, and apps/admin/Dockerfile

---
### AYU-DEP-002 – Docker Compose Production Orchestration & Nginx Reverse Proxy

**Description:** Configure docker-compose.prod.yml with PostgreSQL 16, Redis 7, Nginx reverse proxy, SSL termination, and rate limiting.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-002-01 | Create docker-compose.prod.yml orchestrating API, Web, Admin, PostgreSQL, Redis, and Nginx | DEVOPS |
| AYU-DEP-002-02 | Configure nginx.conf with reverse proxy routing: /api -> API:4000; /admin -> Admin:3001; / -> Web:3000 | DEVOPS |
| AYU-DEP-002-03 | Configure Nginx security headers: CSP, HSTS, X-Content-Type-Options, X-Frame-Options | DEVOPS |
| AYU-DEP-002-04 | Configure Nginx rate limiting: 100 req/min for general API, 10 req/min for auth and payment endpoints | DEVOPS |
| AYU-DEP-002-05 | Configure Gzip and Brotli compression for static frontend assets | DEVOPS |

**Acceptance Criteria:**
* Complete stack boots cleanly via docker-compose -f docker-compose.prod.yml up -d
* Nginx routes traffic securely with SSL headers and rate limiting

**Deliverables:**
* Production Compose in docker-compose.prod.yml and nginx/nginx.conf

---
### AYU-DEP-003 – Automated Database Migration & Production Seeding

**Description:** Implement the production database migration runner and verified initial master seed pipeline.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-002
* AYU-DB-011

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-003-01 | Implement entrypoint migration script running prisma migrate deploy before API startup | BACKEND |
| AYU-DEP-003-02 | Seed essential production data: 8 Categories, 6 Regulatory Services, and Super Admin account | DATABASE |
| AYU-DEP-003-03 | Prevent test persona seeds from running in NODE_ENV=production mode | BACKEND |
| AYU-DEP-003-04 | Implement migration lock mechanism preventing concurrent duplicate migration runs | BACKEND |
| AYU-DEP-003-05 | Test zero-downtime migration rollout against live database container | TESTING |

**Acceptance Criteria:**
* Production migrations run safely on container startup before traffic routing
* Master catalogue and administrative accounts seeded cleanly

**Deliverables:**
* Migration runner in apps/api/scripts/deploy-migrations.sh

---
### AYU-DEP-004 – SSL/TLS Certificate Provisioning & Security Headers

**Description:** Configure automated SSL certificate provisioning via Let's Encrypt / Certbot and enforce A+ SSL Labs rating.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-004-01 | Configure Certbot container in Docker Compose with automated certificate renewal cron | DEVOPS |
| AYU-DEP-004-02 | Enforce TLS 1.3 and high-strength cipher suites in Nginx configuration | DEVOPS |
| AYU-DEP-004-03 | Configure automatic HTTP-to-HTTPS 301 redirection | DEVOPS |
| AYU-DEP-004-04 | Configure CAA DNS records and OCSP stapling | DEVOPS |
| AYU-DEP-004-05 | Verify SSL configuration achieves A+ rating on SSL Labs test criteria | SECURITY |

**Acceptance Criteria:**
* SSL certificates provisioned and auto-renewed
* Nginx scores A+ on SSL security standards

**Deliverables:**
* SSL configuration in nginx/ssl.conf

---
### AYU-DEP-005 – Prometheus Metrics, Health Checks & Sentry Error Tracking

**Description:** Configure production telemetry: Prometheus scrapers, Grafana dashboards, health checks, and Sentry error monitoring.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-002
* AYU-ARCH-012

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-005-01 | Integrate Sentry SDK in apps/api, apps/web, and apps/admin with release tracking | BACKEND |
| AYU-DEP-005-02 | Configure Prometheus metrics endpoint (/metrics) scraping HTTP latency, DB pool, and BullMQ depth | BACKEND |
| AYU-DEP-005-03 | Configure Docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness | DEVOPS |
| AYU-DEP-005-04 | Provide sample Grafana dashboard JSON visualizing platform health and API request throughput | DEVOPS |
| AYU-DEP-005-05 | Test alerting thresholds for error rate spikes (> 1% 5xx errors) | TESTING |

**Acceptance Criteria:**
* Production errors tracked in Sentry with source maps and breadcrumbs
* Prometheus metrics accurately scraped with automated container healthchecks

**Deliverables:**
* Telemetry configuration in apps/api/src/monitoring/

---
### AYU-DEP-006 – Automated PostgreSQL Backup & Disaster Recovery Runbook

**Description:** Implement daily automated encrypted PostgreSQL backups to S3, point-in-time recovery (PITR), and disaster restoration scripts.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-006-01 | Implement automated pg_dump cron container executing daily full database backups | DEVOPS |
| AYU-DEP-006-02 | Encrypt backup archives with GPG and stream to isolated S3 backup bucket with 30-day lifecycle retention | DEVOPS |
| AYU-DEP-006-03 | Implement disaster recovery restore script (scripts/restore-database.sh) with single-command restoration | DEVOPS |
| AYU-DEP-006-04 | Conduct test disaster recovery rehearsal restoring database backup to staging environment in < 15 minutes | TESTING |
| AYU-DEP-006-05 | Document disaster recovery procedures with RPO (< 1 hour) and RTO (< 30 minutes) objectives | DOCUMENTATION |

**Acceptance Criteria:**
* Automated encrypted database backups run daily and stream to off-site S3 storage
* Disaster recovery rehearsal demonstrates full database restoration in under 15 minutes

**Deliverables:**
* Backup scripts in scripts/backup/ and runbook in docs/operations/disaster-recovery.md

---
### AYU-DEP-007 – CI/CD GitHub Actions Build, Test & Lint Pipeline

**Description:** Configure complete GitHub Actions continuous integration and continuous deployment pipelines for monorepo validation and release.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-007-01 | Create .github/workflows/ci.yml running turbo run lint typecheck test on every pull request | DEVOPS |
| AYU-DEP-007-02 | Configure Turborepo remote caching in GitHub Actions to minimize CI pipeline duration | DEVOPS |
| AYU-DEP-007-03 | Create .github/workflows/deploy.yml building production Docker images on push to master | DEVOPS |
| AYU-DEP-007-04 | Configure container registry publishing to GitHub Packages (ghcr.io) with semantic version tags | DEVOPS |
| AYU-DEP-007-05 | Test CI pipeline execution asserting sub-5 minute turnaround for PR validation | DEVOPS |

**Acceptance Criteria:**
* Pull requests automatically validated against linting, typechecking, and tests
* Master branch commits build production Docker images and publish to registry

**Deliverables:**
* GitHub Actions workflows in .github/workflows/

---
### AYU-DEP-008 – Operational Runbooks & Incident Response Playbook

**Description:** Compile comprehensive operational playbooks for platform administration, certificate renewal, scaling, and incident response.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-002
* AYU-DEP-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-008-01 | Compile Incident Response Playbook covering payment gateway downtime, S3 outages, and DB connection spikes | DOCUMENTATION |
| AYU-DEP-008-02 | Compile Seller Verification Operations Manual detailing criteria for Form 25D and Schedule T GMP approvals | DOCUMENTATION |
| AYU-DEP-008-03 | Compile Regulatory Case Escalation Runbook for managing State Licensing Authority deadlines | DOCUMENTATION |
| AYU-DEP-008-04 | Compile Database Scaling Runbook for read replica configuration and connection pool tuning | DOCUMENTATION |
| AYU-DEP-008-05 | Review operational runbooks with technical leads | DOCUMENTATION |

**Acceptance Criteria:**
* Comprehensive operational manuals and incident playbooks compiled
* Clear troubleshooting steps documented for common failure modes

**Deliverables:**
* Operational runbooks in docs/operations/

---
### AYU-DEP-009 – Final Acceptance Handover & Architecture Sign-Off

**Description:** Conduct final architecture review, verify repository cleanliness, and sign off on technical completion of development roadmap.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001
* AYU-DEP-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-009-01 | Conduct formal architecture audit ensuring all 17 phases and 181 tasks are fully specified | ARCHITECTURE |
| AYU-DEP-009-02 | Verify that npm run typecheck, lint, and test pass with zero errors across all workspaces | TESTING |
| AYU-DEP-009-03 | Verify that all documentation links across docs/ are valid and render correctly | DOCUMENTATION |
| AYU-DEP-009-04 | Compile final project handover report summarizing monorepo architecture, achievements, and roadmap | DOCUMENTATION |
| AYU-DEP-009-05 | Formally mark Phase 17 and Development Roadmap as approved for engineering execution | ARCHITECTURE |

**Acceptance Criteria:**
* Formal technical handover completed with zero open architecture discrepancies
* Repository verified as production-ready for modular development

**Deliverables:**
* Final Handover Report in docs/handover/final-handover-report.md
