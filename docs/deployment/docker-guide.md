# AyurSetu Docker & Deployment Guide

## Prerequisites

- Docker Engine 24+ & Docker Compose v2+
- Node.js LTS (20 or 22)
- npm 10+

## Local Infrastructure Launch

To start the supporting backing services:

```bash
# Start Postgres, Redis, and Meilisearch
npm run docker:up

# Check container status
docker compose -f infrastructure/docker/docker-compose.yml ps

# View real-time logs
npm run docker:logs

# Stop services
npm run docker:down
```

## Production Architecture

In production:

1. Nginx terminates SSL/TLS and routes requests:
   - `ayursetu.com` -> Web Application (`apps/web` on port 3000)
   - `admin.ayursetu.com` -> Admin Application (`apps/admin` on port 3001)
   - `api.ayursetu.com` -> Central API (`apps/api` on port 4000)
2. PostgreSQL runs with automated continuous WAL archiving and nightly snapshots.
3. Redis runs in cluster/failover configuration with AOF persistence.
