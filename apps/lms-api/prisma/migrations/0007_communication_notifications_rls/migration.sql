-- Milestone 5 Part 5B: Communication & Notifications + RLS Policies

CREATE TYPE "ChatThreadType" AS ENUM ('DIRECT', 'GROUP', 'COURSE_FORUM');
CREATE TYPE "NotificationChannel" AS ENUM ('IN_APP', 'EMAIL', 'SMS', 'WHATSAPP', 'PUSH');
CREATE TYPE "NotificationCategory" AS ENUM ('OTP_SECURITY', 'ABSENCE_ALERT', 'FEE_BILLING', 'ASSIGNMENT_GRADE', 'DIRECT_MESSAGE', 'ANNOUNCEMENT');
CREATE TYPE "NotificationDeliveryStatus" AS ENUM ('QUEUED', 'SENT', 'FAILED', 'READ');

CREATE TABLE "announcements" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "author_user_id" UUID NOT NULL,
  "author_name" VARCHAR(120) NOT NULL,
  "author_role" VARCHAR(60) NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "title_ur" VARCHAR(160),
  "body" TEXT NOT NULL,
  "body_ur" TEXT,
  "audience_scope" VARCHAR(30) NOT NULL,
  "section_id" UUID,
  "is_pinned" BOOLEAN NOT NULL DEFAULT false,
  "is_urgent" BOOLEAN NOT NULL DEFAULT false,
  "channels_json" JSONB NOT NULL DEFAULT '["IN_APP"]',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_announcements_lookup" ON "announcements"("tenant_id", "is_pinned", "created_at" DESC);

CREATE TABLE "announcement_acks" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "announcement_id" UUID NOT NULL REFERENCES "announcements"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "read_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "announcement_acks_unique" UNIQUE ("tenant_id", "announcement_id", "user_id")
);

CREATE TABLE "chat_threads" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "type" "ChatThreadType" NOT NULL,
  "title" VARCHAR(150),
  "course_offering_id" UUID,
  "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_chat_threads_lookup" ON "chat_threads"("tenant_id", "type", "updated_at" DESC);

CREATE TABLE "chat_participants" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "thread_id" UUID NOT NULL REFERENCES "chat_threads"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "display_name" VARCHAR(120) NOT NULL,
  "role_code" VARCHAR(50) NOT NULL,
  "is_muted" BOOLEAN NOT NULL DEFAULT false,
  "last_read_at" TIMESTAMPTZ,
  PRIMARY KEY ("id"),
  CONSTRAINT "chat_participants_unique" UNIQUE ("tenant_id", "thread_id", "user_id")
);
CREATE INDEX "idx_chat_participants_user" ON "chat_participants"("tenant_id", "user_id");

CREATE TABLE "chat_messages" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "thread_id" UUID NOT NULL REFERENCES "chat_threads"("id") ON DELETE CASCADE,
  "sender_user_id" UUID NOT NULL,
  "sender_name" VARCHAR(120) NOT NULL,
  "sender_role" VARCHAR(50) NOT NULL,
  "body" TEXT NOT NULL,
  "attachment_key" VARCHAR(255),
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_chat_messages_thread" ON "chat_messages"("tenant_id", "thread_id", "created_at");

CREATE TABLE "message_reports" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "message_id" UUID NOT NULL REFERENCES "chat_messages"("id") ON DELETE CASCADE,
  "thread_id" UUID NOT NULL,
  "reported_by" UUID NOT NULL,
  "reason" VARCHAR(300),
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_message_reports_lookup" ON "message_reports"("tenant_id", "created_at" DESC);

CREATE TABLE "notifications" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "category" "NotificationCategory" NOT NULL,
  "channel" "NotificationChannel" NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "body" TEXT NOT NULL,
  "status" "NotificationDeliveryStatus" NOT NULL DEFAULT 'QUEUED',
  "idempotency_key" VARCHAR(140) NOT NULL,
  "scheduled_for" TIMESTAMPTZ,
  "sent_at" TIMESTAMPTZ,
  "read_at" TIMESTAMPTZ,
  "failure_reason" VARCHAR(300),
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "notifications_idempotent_key" UNIQUE ("tenant_id", "idempotency_key")
);
CREATE INDEX "idx_notifications_user" ON "notifications"("tenant_id", "user_id", "status", "created_at" DESC);

CREATE TABLE "notification_preferences" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "quiet_hours_enabled" BOOLEAN NOT NULL DEFAULT false,
  "quiet_start" VARCHAR(5) NOT NULL DEFAULT '22:00',
  "quiet_end" VARCHAR(5) NOT NULL DEFAULT '07:00',
  "matrix_json" JSONB NOT NULL DEFAULT '{}',
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "notification_prefs_unique" UNIQUE ("tenant_id", "user_id")
);

CREATE TABLE "notification_templates" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "code" VARCHAR(60) NOT NULL,
  "category" "NotificationCategory" NOT NULL,
  "title_en" VARCHAR(160) NOT NULL,
  "title_ur" VARCHAR(160) NOT NULL,
  "body_en" TEXT NOT NULL,
  "body_ur" TEXT NOT NULL,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "notification_templates_unique" UNIQUE ("tenant_id", "code")
);

CREATE TABLE "tenant_message_quotas" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "month_key" VARCHAR(7) NOT NULL,
  "monthly_limit" INTEGER NOT NULL DEFAULT 5000,
  "used_count" INTEGER NOT NULL DEFAULT 0,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "tenant_message_quotas_unique" UNIQUE ("tenant_id", "month_key")
);

-- === PostgreSQL RLS & lms_app grants for Milestone 5B ===
DO $$
DECLARE
  tbl TEXT;
  m5b_tables TEXT[] := ARRAY[
    'announcements',
    'announcement_acks',
    'chat_threads',
    'chat_participants',
    'chat_messages',
    'message_reports',
    'notifications',
    'notification_preferences',
    'notification_templates',
    'tenant_message_quotas'
  ];
BEGIN
  FOREACH tbl IN ARRAY m5b_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE %I TO lms_app;', tbl);
  END LOOP;
END $$;
