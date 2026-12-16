-- Milestone 4: Gradebook, Results, Attendance & Calendar + RLS Policies

CREATE TYPE "GradingScaleType" AS ENUM ('PERCENTAGE', 'GPA_4', 'GPA_5', 'LETTER');
CREATE TYPE "AttendanceStatus" AS ENUM ('PRESENT', 'ABSENT', 'LATE', 'EXCUSED');
CREATE TYPE "LeaveRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');
CREATE TYPE "CalendarEventCategory" AS ENUM ('HOLIDAY', 'EXAM', 'PTM', 'SCHOOL_EVENT');

CREATE TABLE "grading_scales" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "name" VARCHAR(80) NOT NULL,
  "scale_type" "GradingScaleType" NOT NULL DEFAULT 'GPA_4',
  "is_default" BOOLEAN NOT NULL DEFAULT false,
  "bands_json" JSONB NOT NULL DEFAULT '[]',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "grading_scales_tenant_name_key" UNIQUE ("tenant_id", "name")
);

CREATE TABLE "gradebook_entries" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "assessment_key" VARCHAR(40) NOT NULL,
  "assessment_title" VARCHAR(120) NOT NULL,
  "weight_percent" DECIMAL(5,2) NOT NULL,
  "max_score" DECIMAL(6,2) NOT NULL,
  "score" DECIMAL(6,2) NOT NULL,
  "remark" VARCHAR(200),
  "graded_by" UUID,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "gradebook_entries_unique_cell" UNIQUE ("tenant_id", "course_offering_id", "student_id", "assessment_key")
);
CREATE INDEX "idx_gradebook_entries_offering" ON "gradebook_entries"("tenant_id", "course_offering_id");

CREATE TABLE "term_results" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "term_id" UUID NOT NULL REFERENCES "terms"("id") ON DELETE CASCADE,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "weighted_percentage" DECIMAL(5,2) NOT NULL,
  "letter_grade" VARCHAR(8) NOT NULL,
  "grade_point" DECIMAL(4,2) NOT NULL,
  "status_label" VARCHAR(30) NOT NULL,
  "remark" VARCHAR(200),
  "is_released" BOOLEAN NOT NULL DEFAULT false,
  "released_at" TIMESTAMPTZ,
  PRIMARY KEY ("id"),
  CONSTRAINT "term_results_unique" UNIQUE ("tenant_id", "term_id", "course_offering_id", "student_id")
);
CREATE INDEX "idx_term_results_lookup" ON "term_results"("tenant_id", "term_id", "student_id");

CREATE TABLE "report_cards" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "term_id" UUID NOT NULL REFERENCES "terms"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "overall_percentage" DECIMAL(5,2) NOT NULL,
  "term_gpa" DECIMAL(4,2) NOT NULL,
  "cumulative_gpa" DECIMAL(4,2) NOT NULL,
  "class_rank" INTEGER NOT NULL DEFAULT 1,
  "class_total" INTEGER NOT NULL DEFAULT 1,
  "attendance_pct" DECIMAL(5,2) NOT NULL DEFAULT 100,
  "promotion_status" VARCHAR(30) NOT NULL DEFAULT 'PROMOTED',
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  "pdf_storage_key" VARCHAR(255),
  "generated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "report_cards_unique" UNIQUE ("tenant_id", "term_id", "student_id")
);

CREATE TABLE "attendance_sessions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "session_date" DATE NOT NULL,
  "section_id" UUID NOT NULL REFERENCES "sections"("id") ON DELETE CASCADE,
  "course_offering_id" UUID REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "taken_by" UUID NOT NULL,
  "saved_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_attendance_sessions_lookup" ON "attendance_sessions"("tenant_id", "session_date", "section_id");
CREATE UNIQUE INDEX "uq_attendance_session_daily" ON "attendance_sessions"("tenant_id", "session_date", "section_id") WHERE "course_offering_id" IS NULL;
CREATE UNIQUE INDEX "uq_attendance_session_subject" ON "attendance_sessions"("tenant_id", "session_date", "section_id", "course_offering_id") WHERE "course_offering_id" IS NOT NULL;

CREATE TABLE "attendance_records" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "session_id" UUID NOT NULL REFERENCES "attendance_sessions"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "status" "AttendanceStatus" NOT NULL DEFAULT 'PRESENT',
  "note" VARCHAR(240),
  "absence_alert_sent_at" TIMESTAMPTZ,
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "attendance_records_unique_student" UNIQUE ("tenant_id", "session_id", "student_id")
);
CREATE INDEX "idx_attendance_records_student" ON "attendance_records"("tenant_id", "student_id", "status");

CREATE TABLE "leave_requests" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "requested_by" UUID NOT NULL,
  "from_date" DATE NOT NULL,
  "to_date" DATE NOT NULL,
  "reason" VARCHAR(500) NOT NULL,
  "attachment_url" TEXT,
  "status" "LeaveRequestStatus" NOT NULL DEFAULT 'PENDING',
  "reviewed_by" UUID,
  "review_note" VARCHAR(300),
  "reviewed_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_leave_requests_lookup" ON "leave_requests"("tenant_id", "status", "from_date");

CREATE TABLE "calendar_events" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "title" VARCHAR(150) NOT NULL,
  "title_ur" VARCHAR(150),
  "category" "CalendarEventCategory" NOT NULL DEFAULT 'SCHOOL_EVENT',
  "starts_at" TIMESTAMPTZ NOT NULL,
  "ends_at" TIMESTAMPTZ,
  "is_all_day" BOOLEAN NOT NULL DEFAULT false,
  "location" VARCHAR(150),
  "course_offering_id" UUID REFERENCES "course_offerings"("id") ON DELETE SET NULL,
  "section_id" UUID REFERENCES "sections"("id") ON DELETE SET NULL,
  "reminder_minutes" INTEGER NOT NULL DEFAULT 60,
  "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_calendar_events_lookup" ON "calendar_events"("tenant_id", "starts_at", "category");

-- === PostgreSQL RLS & lms_app grants for Milestone 4 ===
DO $$
DECLARE
  tbl TEXT;
  m4_tables TEXT[] := ARRAY[
    'grading_scales',
    'gradebook_entries',
    'term_results',
    'report_cards',
    'attendance_sessions',
    'attendance_records',
    'leave_requests',
    'calendar_events'
  ];
BEGIN
  FOREACH tbl IN ARRAY m4_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE %I TO lms_app;', tbl);
  END LOOP;
END $$;
