# ServAI Frontend — Next.js 14+ with TypeScript
# Multi-stage build: development (hot-reload) & production (static export / server)

# ─── Stage 1: Dependencies ────────────────────────────────────────────
FROM node:20-alpine AS deps

RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copy package manifests
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./

# Install dependencies (frozen lockfile for reproducibility)
RUN \
  if [ -f pnpm-lock.yaml ]; then \
    npm install -g pnpm && pnpm install --frozen-lockfile; \
  elif [ -f yarn.lock ]; then \
    yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then \
    npm ci --only=production; \
  else \
    npm install; \
  fi

# ─── Stage 2: Builder ─────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build arguments (injected at build time)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_WS_URL

ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL:-http://localhost:8000} \
    NEXT_PUBLIC_WS_URL=${NEXT_PUBLIC_WS_URL:-ws://localhost:8000/ws} \
    NEXT_TELEMETRY_DISABLED=1

# Build the Next.js application
RUN npm run build

# ─── Stage 3: Development ─────────────────────────────────────────────
FROM node:20-alpine AS development

WORKDIR /app

# Copy package manifests and install all deps (including dev)
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./
RUN \
  if [ -f pnpm-lock.yaml ]; then \
    npm install -g pnpm && pnpm install; \
  elif [ -f yarn.lock ]; then \
    yarn; \
  elif [ -f package-lock.json ]; then \
    npm ci; \
  else \
    npm install; \
  fi

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

# Run Next.js dev server with hot-reload
CMD ["npm", "run", "dev"]

# ─── Stage 4: Production (Standalone) ─────────────────────────────────
FROM node:20-alpine AS production

RUN addgroup --system servai && \
    adduser --system --ingroup servai --no-create-home servai

WORKDIR /app

# Copy standalone build output from builder
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME="0.0.0.0"

USER servai

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=15s \
    CMD wget -qO- http://localhost:3000/api/health || exit 1

# Next.js standalone server
CMD ["node", "server.js"]