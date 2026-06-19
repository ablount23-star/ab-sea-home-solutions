# ServAI Backend — FastAPI with Python 3.12
# Multi-stage build: development (hot-reload) & production (optimized)

# ─── Stage 1: Base ────────────────────────────────────────────────────
FROM python:3.12-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    POETRY_VERSION=1.8.2 \
    POETRY_HOME=/opt/poetry \
    POETRY_VIRTUALENVS_IN_PROJECT=true \
    POETRY_NO_INTERACTION=1

# Install system dependencies (including build tools for psycopg2, etc.)
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# ─── Stage 2: Dependencies ────────────────────────────────────────────
FROM base AS deps

# Install Poetry
RUN curl -sSL https://install.python-poetry.org | python3 -
ENV PATH="$POETRY_HOME/bin:$PATH"

# Copy dependency manifests
COPY pyproject.toml poetry.lock* ./

# Install dependencies (no dev for production)
RUN poetry install --no-root --only main --no-interaction

# ─── Stage 3: Development ─────────────────────────────────────────────
FROM base AS development

# Copy Poetry from deps stage
COPY --from=deps $POETRY_HOME $POETRY_HOME
ENV PATH="$POETRY_HOME/bin:$PATH"

# Copy dependency manifests and install ALL dependencies (including dev)
COPY pyproject.toml poetry.lock* ./
RUN poetry install --no-root --no-interaction

# Copy application source (mounted as volume in dev, but provide defaults)
COPY . .

# Expose port
EXPOSE 8000

# Run with hot-reload via uvicorn
CMD ["poetry", "run", "uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]

# ─── Stage 4: Production ──────────────────────────────────────────────
FROM base AS production

# Copy installed dependencies from deps stage
COPY --from=deps /app/.venv /app/.venv
ENV PATH="/app/.venv/bin:$PATH"

# Copy application source
COPY . .

# Create non-root user
RUN addgroup --system servai && \
    adduser --system --ingroup servai --no-create-home servai && \
    chown -R servai:servai /app
USER servai

# Expose port
EXPOSE 8000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=15s \
    CMD curl -f http://localhost:8000/health || exit 1

# Run with gunicorn + uvicorn workers for production
CMD ["gunicorn", "src.main:app", \
     "--worker-class", "uvicorn.workers.UvicornWorker", \
     "--bind", "0.0.0.0:8000", \
     "--workers", "4", \
     "--max-requests", "10000", \
     "--max-requests-jitter", "1000", \
     "--timeout", "120", \
     "--keep-alive", "5", \
     "--access-logfile", "-", \
     "--error-logfile", "-"]