# PHASE 17 – Technical Completion & Deployment Preparation

**Phase Number:** 17  
**Status:** BACKLOG  
**Focus Areas:** DEVOPS, DEPLOYMENT, READINESS  

---

## 1. Phase Overview & Objectives

This phase addresses critical commerce, operational administration, quality verification, and technical readiness required for the AyurSetu platform.

---

## 2. Parallel Development Strategy

* **Full-Stack Execution:** Backend services, database state machines, and frontend admin/web interfaces are constructed in parallel.
* **Continuous Testing:** Every task mandates automated unit, integration, and security test coverage.
* **Release Readiness:** Operations and DevOps tasks ensure that the built platform can be packaged, configured, and deployed cleanly.

---

## 3. Tasks & Subtasks Breakdown

### AYU-DEP-001 – Monorepo Production Build & Bundle Optimization

**Description:** Verify clean, optimized production builds across all monorepo packages, Next.js apps, and NestJS API with bundle size analysis.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-TST-001
* AYU-TST-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-001-01 | Execute npm run build across all 7 packages and apps via Turborepo | DEVOPS |
| AYU-DEP-001-02 | Run Next.js bundle analyzer on apps/web and apps/admin to identify heavy dependencies | DEVOPS |
| AYU-DEP-001-03 | Optimize code splitting and dynamic imports for heavy components (e.g. DocumentViewer) | DEVOPS |


**Acceptance Criteria:**
* npm run build executes with 0 warnings or errors in < 60s
* First load JS shared bundle < 120kB

**Deliverables:**
* Production build artifacts in dist/ and .next/
* Bundle analysis report

---
### AYU-DEP-002 – Environment Configuration & Secret Management Review

**Description:** Audit environment variable templates (.env.example) and configure production secret injection via environment files or vaults.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-002-01 | Audit root and app-level .env.example files for completeness | DEVOPS |
| AYU-DEP-002-02 | Ensure no production secrets, API keys, or private keys are committed to Git | DEVOPS |
| AYU-DEP-002-03 | Document production environment variables runbook in docs/deployment/ | DOCUMENTATION |


**Acceptance Criteria:**
* All required production variables documented with type and description
* Git repo clean of secrets

**Deliverables:**
* Environment configuration runbook in docs/deployment/environment-configuration.md

---
### AYU-DEP-003 – PostgreSQL Migration Runbook & Rollback Strategy

**Description:** Establish standard operating procedures for executing Prisma migrations in production environments with zero downtime.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-003-01 | Document prisma migrate deploy production execution steps | DEVOPS |
| AYU-DEP-003-02 | Document rollback strategy for non-destructive vs destructive schema changes | DEVOPS |
| AYU-DEP-003-03 | Document connection pool sizing (PgBouncer) for high traffic | DEVOPS |


**Acceptance Criteria:**
* Clear step-by-step migration runbook documented
* Rollback path defined for every migration type

**Deliverables:**
* Database Migration Runbook in docs/deployment/database-migrations.md

---
### AYU-DEP-004 – Reverse Proxy & Nginx Routing Configuration

**Description:** Author Nginx reverse proxy configuration routing public traffic to apps/web (port 3000), admin traffic to apps/admin (port 3001), and API traffic to apps/api (port 4000).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-004-01 | Write Nginx configuration file with upstream definitions and proxy_pass rules | DEVOPS |
| AYU-DEP-004-02 | Configure gzip/brotli compression and static asset caching headers | DEVOPS |
| AYU-DEP-004-03 | Configure client request body limits (max 15MB for document uploads) | DEVOPS |
| AYU-DEP-004-04 | Test Nginx configuration syntax with nginx -t | TESTING |


**Acceptance Criteria:**
* Nginx config cleanly routes traffic by subdomain or path
* Static assets served with aggressive cache headers

**Deliverables:**
* Production Nginx configuration template in docs/deployment/nginx.conf.template

---
### AYU-DEP-005 – HTTPS / TLS Certificate & Security Header Setup

**Description:** Configure automated TLS certificate provisioning (Let's Encrypt / Certbot) and harden HTTP security headers (HSTS, CSP, X-Frame-Options).

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-005-01 | Document Certbot TLS renewal automation runbook | DEVOPS |
| AYU-DEP-005-02 | Configure HSTS (max-age=31536000; includeSubDomains; preload) | DEVOPS |
| AYU-DEP-005-03 | Configure Content-Security-Policy (CSP) headers avoiding unsafe inline scripts | DEVOPS |


**Acceptance Criteria:**
* Security headers achieve A+ rating on securityheaders.com audit
* Automated certificate renewal configured

**Deliverables:**
* Security headers configuration guide in docs/deployment/security-headers.md

---
### AYU-DEP-006 – Structured Logging & Error Capture Configuration

**Description:** Configure production structured JSON logging with request correlation IDs and log rotation policies.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-006-01 | Configure Winston/Pino logger writing formatted JSON to stdout and log files | DEVOPS |
| AYU-DEP-006-02 | Configure logrotate daemon for compressing and retaining logs for 90 days | DEVOPS |
| AYU-DEP-006-03 | Test error capturing and stack trace formatting in production mode | TESTING |


**Acceptance Criteria:**
* Logs output in structured JSON format
* Sensitive fields (passwords, tokens) strictly masked

**Deliverables:**
* Logging configuration in docs/deployment/logging-configuration.md

---
### AYU-DEP-007 – Database Backup, Snapshot & Recovery Runbook

**Description:** Establish automated daily PostgreSQL database backups (pg_dump), point-in-time recovery runbook, and restoration drills.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-007-01 | Write automated cron backup script for daily compressed PostgreSQL dumps | DEVOPS |
| AYU-DEP-007-02 | Document disaster recovery runbook: restore database from dump in < 30 minutes | DOCUMENTATION |
| AYU-DEP-007-03 | Perform test restoration on isolated staging environment and verify data integrity | TESTING |


**Acceptance Criteria:**
* Automated backup script executes without error
* Recovery runbook verified in staging drill

**Deliverables:**
* Backup script and disaster recovery runbook in docs/deployment/backup-and-recovery.md

---
### AYU-DEP-008 – Health Checks & Production Monitoring Setup

**Description:** Configure liveness and readiness health check endpoints (/api/v1/health) for PostgreSQL connection, memory, and disk health.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-008-01 | Implement Terminus health check indicator in HealthModule checking Prisma connectivity | BACKEND |
| AYU-DEP-008-02 | Implement memory heap and disk storage health indicators | BACKEND |
| AYU-DEP-008-03 | Configure uptime monitoring pings on /api/v1/health | DEVOPS |
| AYU-DEP-008-04 | Test health check endpoint responding 200 OK when healthy and 503 Service Unavailable when DB is down | TESTING |


**Acceptance Criteria:**
* Health check returns 200 with component statuses
* Fails immediately if database connection is dropped

**Deliverables:**
* Production health check endpoint
* Monitoring setup guide in docs/deployment/health-monitoring.md

---
### AYU-DEP-009 – Production Smoke Test Plan & Release Sign-Off Checklist

**Description:** Draft the comprehensive release sign-off checklist and post-deployment smoke test verification suite.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DEP-001
* AYU-DEP-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-DEP-009-01 | Document pre-release engineering checklist (migrations, env vars, builds) | DOCUMENTATION |
| AYU-DEP-009-02 | Document production smoke test plan covering all critical user journeys | DOCUMENTATION |
| AYU-DEP-009-03 | Create release sign-off template for Engineering Lead, Tech PM, and QA Lead | DOCUMENTATION |


**Acceptance Criteria:**
* Release checklist covers all technical verification gates
* Smoke tests verify production sanity

**Deliverables:**
* Release checklist in docs/deployment/release-signoff-checklist.md
* Smoke test plan

---
