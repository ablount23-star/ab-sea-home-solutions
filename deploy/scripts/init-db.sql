-- ServAI — Database Initialization
-- Runs automatically on first PostgreSQL container start

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create schemas
CREATE SCHEMA IF NOT EXISTS servai;
CREATE SCHEMA IF NOT EXISTS agents;
CREATE SCHEMA IF NOT EXISTS telemetry;

-- Set search path
ALTER DATABASE servai SET search_path TO servai, agents, telemetry, public;

-- Create roles if needed (adjust for your auth strategy)
-- CREATE ROLE servai_reader;
-- CREATE ROLE servai_writer;

-- Sample base tables (agents, workspaces, users)
-- Full migration managed by Alembic / FastAPI, this is just bootstrap

CREATE TABLE IF NOT EXISTS servai.workspaces (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(255) NOT NULL,
    slug        VARCHAR(255) UNIQUE NOT NULL,
    tier        VARCHAR(50) NOT NULL DEFAULT 'starter',
    settings    JSONB DEFAULT '{}',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS servai.users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id    UUID REFERENCES servai.workspaces(id) ON DELETE CASCADE,
    email           VARCHAR(255) UNIQUE NOT NULL,
    name            VARCHAR(255) NOT NULL,
    role            VARCHAR(50) NOT NULL DEFAULT 'member',
    preferences     JSONB DEFAULT '{}',
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS agents.agent_configs (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID REFERENCES servai.workspaces(id) ON DELETE CASCADE,
    agent_type  VARCHAR(100) NOT NULL,  -- 'ceo', 'marketing', 'sales', 'cs', 'ops', 'reputation', 'finance'
    enabled     BOOLEAN NOT NULL DEFAULT TRUE,
    config      JSONB DEFAULT '{}',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(workspace_id, agent_type)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_users_workspace ON servai.users(workspace_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON servai.users(email);
CREATE INDEX IF NOT EXISTS idx_agent_configs_workspace ON agents.agent_configs(workspace_id);
CREATE INDEX IF NOT EXISTS idx_agent_configs_type ON agents.agent_configs(agent_type);