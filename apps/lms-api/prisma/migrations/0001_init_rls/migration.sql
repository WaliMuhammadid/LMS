-- Milestone 1 Initial Schema + PostgreSQL Row-Level Security (RLS)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "AcademicMode" AS ENUM ('K12_SCHOOL', 'COLLEGE_UNIVERSITY', 'HYBRID');
CREATE TYPE "TenantStatus" AS ENUM ('TRIAL', 'ACTIVE', 'GRACE_PERIOD', 'SUSPENDED', 'CANCELLED');
CREATE TYPE "UserStatus" AS ENUM ('PENDING_SETUP', 'ACTIVE', 'LOCKED', 'DISABLED');
CREATE TYPE "TokenPurpose" AS ENUM ('SET_PASSWORD', 'RESET_PASSWORD', 'LOGIN_OTP', 'TWO_FA_BACKUP');
CREATE TYPE "PermissionAction" AS ENUM ('READ', 'CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'EXPORT');
CREATE TYPE "PermissionScope" AS ENUM ('ALL', 'CAMPUS', 'DEPARTMENT', 'ASSIGNED', 'SELF');
CREATE TYPE "SsoProtocol" AS ENUM ('OIDC', 'SAML');

CREATE TABLE "tenants" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "subscription_id" UUID NOT NULL,
  "slug" VARCHAR(60) NOT NULL,
  "name" VARCHAR(150) NOT NULL,
  "academic_mode" "AcademicMode" NOT NULL DEFAULT 'K12_SCHOOL',
  "status" "TenantStatus" NOT NULL DEFAULT 'ACTIVE',
  "branding_json" JSONB NOT NULL DEFAULT '{}',
  "settings_json" JSONB NOT NULL DEFAULT '{}',
  "timezone" VARCHAR(60) NOT NULL DEFAULT 'Asia/Karachi',
  "default_locale" VARCHAR(5) NOT NULL DEFAULT 'en',
  "currency" VARCHAR(3) NOT NULL DEFAULT 'PKR',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT "tenants_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "tenants_subscription_id_key" UNIQUE ("subscription_id"),
  CONSTRAINT "tenants_slug_key" UNIQUE ("slug")
);

CREATE TABLE "tenant_domains" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "domain" VARCHAR(255) NOT NULL UNIQUE,
  "is_primary" BOOLEAN NOT NULL DEFAULT false,
  "verified_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_tenant_domains_tenant" ON "tenant_domains"("tenant_id");

CREATE TABLE "tenant_entitlements" (
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "plan_code" VARCHAR(40) NOT NULL,
  "max_students" INTEGER NOT NULL,
  "max_teachers" INTEGER NOT NULL,
  "max_storage_bytes" BIGINT NOT NULL,
  "enabled_modules" JSONB NOT NULL DEFAULT '[]',
  "current_students" INTEGER NOT NULL DEFAULT 0,
  "current_teachers" INTEGER NOT NULL DEFAULT 0,
  "current_storage_bytes" BIGINT NOT NULL DEFAULT 0,
  "synced_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("tenant_id")
);

CREATE TABLE "users" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "email" VARCHAR(180),
  "phone" VARCHAR(30),
  "password_hash" TEXT,
  "full_name" VARCHAR(150) NOT NULL,
  "full_name_ur" VARCHAR(150),
  "avatar_url" TEXT,
  "locale" VARCHAR(5) NOT NULL DEFAULT 'en',
  "theme" VARCHAR(10) NOT NULL DEFAULT 'light',
  "status" "UserStatus" NOT NULL DEFAULT 'PENDING_SETUP',
  "two_fa_enabled" BOOLEAN NOT NULL DEFAULT false,
  "two_fa_secret_enc" TEXT,
  "failed_attempts" INTEGER NOT NULL DEFAULT 0,
  "locked_until" TIMESTAMPTZ,
  "last_login_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "users_tenant_email_key" UNIQUE ("tenant_id", "email"),
  CONSTRAINT "users_tenant_phone_key" UNIQUE ("tenant_id", "phone")
);
CREATE INDEX "idx_users_tenant_status" ON "users"("tenant_id", "status");

CREATE TABLE "roles" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "code" VARCHAR(50) NOT NULL,
  "name" VARCHAR(100) NOT NULL,
  "is_system" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "roles_tenant_code_key" UNIQUE ("tenant_id", "code")
);

CREATE TABLE "role_permissions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "role_id" UUID NOT NULL REFERENCES "roles"("id") ON DELETE CASCADE,
  "resource" VARCHAR(80) NOT NULL,
  "action" "PermissionAction" NOT NULL,
  "scope" "PermissionScope" NOT NULL DEFAULT 'ALL',
  PRIMARY KEY ("id"),
  CONSTRAINT "role_permissions_unique" UNIQUE ("tenant_id", "role_id", "resource", "action")
);

CREATE TABLE "user_roles" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "role_id" UUID NOT NULL REFERENCES "roles"("id") ON DELETE CASCADE,
  "campus_id" UUID,
  "department_id" UUID,
  PRIMARY KEY ("id"),
  CONSTRAINT "user_roles_unique" UNIQUE ("tenant_id", "user_id", "role_id")
);

CREATE TABLE "user_sessions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "refresh_token_hash" TEXT NOT NULL,
  "family_id" UUID NOT NULL,
  "device_info" VARCHAR(255),
  "ip_address" VARCHAR(64),
  "trusted_until" TIMESTAMPTZ,
  "expires_at" TIMESTAMPTZ NOT NULL,
  "revoked_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_sessions_tenant_user" ON "user_sessions"("tenant_id", "user_id");

CREATE TABLE "auth_tokens" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "purpose" "TokenPurpose" NOT NULL,
  "token_hash" TEXT NOT NULL,
  "expires_at" TIMESTAMPTZ NOT NULL,
  "used_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_auth_tokens_lookup" ON "auth_tokens"("tenant_id", "user_id", "purpose");

CREATE TABLE "sso_providers" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "protocol" "SsoProtocol" NOT NULL,
  "name" VARCHAR(100) NOT NULL,
  "client_id" VARCHAR(255) NOT NULL,
  "config_enc" TEXT NOT NULL,
  "enabled" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_sso_providers_tenant" ON "sso_providers"("tenant_id");

CREATE TABLE "audit_logs" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "actor_user_id" UUID,
  "actor_role" VARCHAR(50),
  "action" VARCHAR(80) NOT NULL,
  "entity_type" VARCHAR(80) NOT NULL,
  "entity_id" VARCHAR(120),
  "before_json" JSONB,
  "after_json" JSONB,
  "ip_address" VARCHAR(64),
  "user_agent" VARCHAR(255),
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_audit_logs_tenant_created" ON "audit_logs"("tenant_id", "created_at" DESC);

-- === Immutable Audit Log Guard ===
CREATE OR REPLACE FUNCTION prevent_audit_log_mutation()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'audit_logs is append-only; UPDATE and DELETE are forbidden';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_audit_logs_immutable
BEFORE UPDATE OR DELETE ON "audit_logs"
FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_mutation();

-- === PostgreSQL Row-Level Security (RLS) Policies ===
DO $$
DECLARE
  tbl TEXT;
  rls_tables TEXT[] := ARRAY[
    'tenant_domains',
    'tenant_entitlements',
    'users',
    'roles',
    'role_permissions',
    'user_roles',
    'user_sessions',
    'auth_tokens',
    'sso_providers',
    'audit_logs'
  ];
BEGIN
  FOREACH tbl IN ARRAY rls_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
  END LOOP;
END $$;
