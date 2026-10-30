#!/usr/bin/env bash
set -e

ACTION="${1:-start}"
COMPOSE_FILE="infrastructure/docker/docker-compose.yml"

case "$ACTION" in
  start)
    echo "Starting PostgreSQL, Redis, and Meilisearch containers..."
    docker compose -f "$COMPOSE_FILE" up -d
    ;;
  stop)
    echo "Stopping AyurSetu containers..."
    docker compose -f "$COMPOSE_FILE" down
    ;;
  restart)
    echo "Restarting AyurSetu containers..."
    docker compose -f "$COMPOSE_FILE" restart
    ;;
  status)
    docker compose -f "$COMPOSE_FILE" ps
    ;;
  seed)
    echo "Running baseline database seed..."
    npm run db:seed --workspace=apps/api
    ;;
  *)
    echo "Usage: $0 {start|stop|restart|status|seed}"
    exit 1
    ;;
esac
