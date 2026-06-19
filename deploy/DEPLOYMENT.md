# ServAI — Deployment Guide

## Architecture Overview

ServAI runs as a **Docker Compose** stack in development and **Kubernetes** in production. This document covers local development setup, production deployment, and common operational tasks.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start (Docker Compose)](#quick-start-docker-compose)
3. [Configuration](#configuration)
4. [Development Workflow](#development-workflow)
5. [Production Deployment](#production-deployment)
6. [Monitoring](#monitoring)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- **Docker** 24.0+ & **Docker Compose** v2.20+
- **Git** 2.40+
- **Python** 3.12+ (for local backend dev without Docker)
- **Node.js** 20+ (for local frontend dev without Docker)

---

## Quick Start (Docker Compose)

```bash
# 1. Clone the repo
cd /home/team/shared/servai/deploy

# 2. Copy environment templates
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Edit .env files with your values (at minimum: LLM_API_KEY in backend/.env)

# 4. Start everything
docker compose up -d

# 5. Verify health
curl http://localhost:8000/health
curl http://localhost:3000/api/health

# 6. Access services
#    - Frontend:   http://localhost:3000
#    - Backend:    http://localhost:8000
#    - API Docs:   http://localhost:8000/docs
#    - Qdrant:     http://localhost:6333/dashboard
#    - Grafana:    http://localhost:3001 (admin / servai_grafana)
```

---

## Configuration

### Backend Environment Variables

| Variable           | Required | Default                | Description                  |
|--------------------|----------|------------------------|------------------------------|
| `DATABASE_URL`     | Yes      | (compose auto-set)     | PostgreSQL connection string |
| `REDIS_URL`        | Yes      | (compose auto-set)     | Redis connection string      |
| `QDRANT_URL`       | Yes      | (compose auto-set)     | Qdrant REST endpoint         |
| `LLM_API_KEY`      | Yes      | —                      | OpenAI API key               |
| `SECRET_KEY`       | Yes      | —                      | JWT encryption key           |
| `LOG_LEVEL`        | No       | INFO                   | Python log level             |

See `backend/.env.example` for a complete reference.

### Frontend Environment Variables

| Variable               | Required | Default                    | Description                  |
|------------------------|----------|----------------------------|------------------------------|
| `NEXT_PUBLIC_API_URL`  | Yes      | http://localhost:8000       | Backend URL (browser-facing) |
| `NEXT_PUBLIC_WS_URL`   | Yes      | ws://localhost:8000/ws      | WebSocket URL                |
| `INTERNAL_API_URL`     | Yes      | http://backend:8000         | Backend URL (server-side)    |

See `frontend/.env.example` for a complete reference.

---

## Development Workflow

### Running Without Docker (Backend)

```bash
cd /home/team/shared/servai/deploy/backend
poetry install
poetry run alembic upgrade head
poetry run uvicorn src.main:app --reload --port 8000
```

### Running Without Docker (Frontend)

```bash
cd /home/team/shared/servai/deploy/frontend
npm install
npm run dev
```

### Common Docker Compose Commands

```bash
# Build images
docker compose build

# Start specific services
docker compose up -d postgres redis qdrant

# View logs (specific service)
docker compose logs -f backend

# Execute commands in a running container
docker compose exec backend alembic upgrade head

# Rebuild and restart a service
docker compose up -d --build backend

# Reset everything (destroys data)
docker compose down -v
```

---

## Production Deployment

### Option 1: Docker Compose (Single Server)

For small deployments (< 50 customers), Docker Compose is sufficient:

```bash
# Set environment
export BUILD_TARGET=production
export BACKEND_SRC_MOUNT=""

# Build production images
docker compose build

# Start production stack
docker compose -f docker-compose.yml --env-file .env.prod up -d
```

### Option 2: Kubernetes (Multi-Server)

For production deployments at scale:

```bash
# Prerequisites
# 1. Provision a Kubernetes cluster (EKS, GKE, AKS)
# 2. Install kubectl configured for your cluster
# 3. Install nginx-ingress-controller

# Deploy
kubectl apply -f deploy/k8s/00-namespace.yaml
kubectl apply -f deploy/k8s/01-postgres.yaml
kubectl apply -f deploy/k8s/02-redis.yaml
kubectl apply -f deploy/k8s/03-qdrant.yaml
kubectl apply -f deploy/k8s/04-backend.yaml
kubectl apply -f deploy/k8s/05-frontend.yaml
kubectl apply -f deploy/k8s/06-ingress.yaml

# Verify
kubectl get pods -n servai
kubectl get ingress -n servai
```

---

## Monitoring

### Metrics Endpoints

| Service    | Endpoint                  |
|------------|---------------------------|
| Backend    | http://localhost:8000/metrics |
| Qdrant     | http://localhost:6333/metrics |
| Prometheus | http://localhost:9090      |
| Grafana    | http://localhost:3001      |

### Grafana Dashboards

Access Grafana at `http://localhost:3001` (default: `admin` / `servai_grafana`).

Pre-configured data sources:
- Prometheus (metrics)
- PostgreSQL (business queries)

---

## Troubleshooting

### Service Won't Start

```bash
# Check logs
docker compose logs <service-name>

# Verify dependencies are healthy
docker compose ps

# Check health endpoint
curl http://localhost:8000/health

# Reset service
docker compose restart <service-name>
```

### Database Connection Issues

```bash
# Test PostgreSQL connection
docker compose exec postgres psql -U servai -d servai -c "SELECT 1"

# Test Redis connection
docker compose exec redis redis-cli -a servai_redis_dev ping

# Test Qdrant
curl http://localhost:6333/health
```

### Port Conflicts

If ports are already in use, change the host port mapping in `docker-compose.yml`:

```yaml
services:
  postgres:
    ports:
      - "5433:5432"  # Change left side (host port)
```

### Data Reset

To completely reset all data:

```bash
docker compose down -v
docker compose up -d
```

---

## File Reference

All deployment artifacts are in `/home/team/shared/servai/deploy/`:

```
deploy/
├── docker-compose.yml          # Main compose file
├── backend/
│   ├── Dockerfile              # Multi-stage build
│   └── .env.example            # Environment template
├── frontend/
│   ├── Dockerfile              # Multi-stage build
│   └── .env.example            # Environment template
├── nginx/
│   └── nginx.conf              # Reverse proxy config
├── monitoring/
│   ├── prometheus.yml          # Scrape configuration
│   └── grafana/
│       ├── datasources/        # Auto-provisioned data sources
│       └── dashboards/         # Auto-provisioned dashboards
├── k8s/
│   ├── 00-namespace.yaml       # Namespace + ConfigMap
│   ├── 01-postgres.yaml        # PostgreSQL StatefulSet
│   ├── 02-redis.yaml           # Redis Deployment
│   ├── 03-qdrant.yaml          # Qdrant StatefulSet
│   ├── 04-backend.yaml         # Backend Deployment + HPA
│   ├── 05-frontend.yaml        # Frontend Deployment + HPA
│   └── 06-ingress.yaml         # Ingress + Secrets
├── scripts/
│   ├── deploy.sh               # Helper script
│   └── init-db.sql             # Database bootstrap
└── .github/
    └── workflows/
        └── ci.yml              # CI/CD pipeline
```