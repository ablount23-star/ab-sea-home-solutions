#!/bin/bash
# ServAI — Deployment Helper Script
# Usage:
#   ./scripts/deploy.sh [environment] [action]
#
# Environments: dev, staging, prod
# Actions:      build, up, down, restart, logs, clean

set -euo pipefail

ENV="${1:-dev}"
ACTION="${2:-up}"
COMPOSE_FILE="/home/team/shared/servai/deploy/docker-compose.yml"
ENV_FILE="/home/team/shared/servai/deploy/.env.${ENV}"

case "${ACTION}" in
  build)
    echo "🚀 Building ServAI images (${ENV})..."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" build
    ;;
  up)
    echo "🚀 Starting ServAI (${ENV})..."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" up -d
    echo "✅ ServAI is running. Use 'deploy.sh ${ENV} logs' to follow."
    ;;
  down)
    echo "🛑 Stopping ServAI (${ENV})..."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" down
    ;;
  restart)
    echo "🔄 Restarting ServAI (${ENV})..."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" restart
    ;;
  logs)
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" logs -f
    ;;
  ps)
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" ps
    ;;
  clean)
    echo "🧹 Cleaning ServAI — removing containers, volumes, and images..."
    docker compose -f "${COMPOSE_FILE}" --env-file "${ENV_FILE}" down -v --remove-orphans
    ;;
  *)
    echo "Usage: $0 [dev|staging|prod] [build|up|down|restart|logs|ps|clean]"
    exit 1
    ;;
esac