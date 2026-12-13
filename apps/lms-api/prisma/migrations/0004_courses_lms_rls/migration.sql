-- Milestone 3: Courses, Assignments, Quizzes, Live Classes + RLS Policies

CREATE TYPE "LessonContentType" AS ENUM ('TEXT', 'VIDEO', 'FILE', 'LINK');
CREATE TYPE "LatePolicy" AS ENUM ('NO_LATE', 'PENALTY_PER_DAY', 'ALLOW_WITH_TAG');
CREATE TYPE "SubmissionStatus" AS ENUM ('SUBMITTED', 'LATE', 'GRADED', 'RESUBMIT_REQUESTED');
CREATE TYPE "QuestionType" AS ENUM ('MCQ_SINGLE', 'MCQ_MULTI', 'TRUE_FALSE', 'SHORT_ANSWER', 'LONG_ESSAY');
CREATE TYPE "QuestionDifficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');
CREATE TYPE "PublishResultsMode" AS ENUM ('IMMEDIATE', 'MANUAL');
CREATE TYPE "QuizAttemptStatus" AS ENUM ('IN_PROGRESS', 'SUBMITTED', 'GRADED');
CREATE TYPE "LiveProvider" AS ENUM ('ZOOM', 'GOOGLE_MEET', 'JITSI');
CREATE TYPE "LiveSessionStatus" AS ENUM ('SCHEDULED', 'LIVE', 'ENDED');

CREATE TABLE "course_modules" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "title" VARCHAR(150) NOT NULL,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_course_modules_lookup" ON "course_modules"("tenant_id", "course_offering_id", "sort_order");

CREATE TABLE "lessons" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "module_id" UUID NOT NULL REFERENCES "course_modules"("id") ON DELETE CASCADE,
  "title" VARCHAR(150) NOT NULL,
  "content_type" "LessonContentType" NOT NULL,
  "body_html" TEXT,
  "media_url" TEXT,
  "file_size_bytes" BIGINT NOT NULL DEFAULT 0,
  "duration_sec" INTEGER NOT NULL DEFAULT 0,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "is_published" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_lessons_lookup" ON "lessons"("tenant_id", "module_id", "sort_order");

CREATE TABLE "lesson_progress" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "lesson_id" UUID NOT NULL REFERENCES "lessons"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL,
  "completed_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "lesson_progress_unique" UNIQUE ("tenant_id", "lesson_id", "student_id")
);

CREATE TABLE "assignments" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "title" VARCHAR(150) NOT NULL,
  "instructions_html" TEXT NOT NULL,
  "max_score" DECIMAL(6,2) NOT NULL DEFAULT 100,
  "weight_percent" DECIMAL(5,2) NOT NULL DEFAULT 20,
  "due_at" TIMESTAMPTZ NOT NULL,
  "cutoff_at" TIMESTAMPTZ,
  "late_policy" "LatePolicy" NOT NULL DEFAULT 'ALLOW_WITH_TAG',
  "late_penalty_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
  "allow_resubmit" BOOLEAN NOT NULL DEFAULT true,
  "rubric_json" JSONB NOT NULL DEFAULT '[]',
  "is_published" BOOLEAN NOT NULL DEFAULT true,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_assignments_lookup" ON "assignments"("tenant_id", "course_offering_id", "due_at");

CREATE TABLE "assignment_submissions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "assignment_id" UUID NOT NULL REFERENCES "assignments"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL,
  "attempt_no" INTEGER NOT NULL DEFAULT 1,
  "text_body" TEXT,
  "files_json" JSONB NOT NULL DEFAULT '[]',
  "submitted_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "is_late" BOOLEAN NOT NULL DEFAULT false,
  "score" DECIMAL(6,2),
  "feedback_html" TEXT,
  "rubric_scores_json" JSONB,
  "graded_by" UUID,
  "graded_at" TIMESTAMPTZ,
  "status" "SubmissionStatus" NOT NULL DEFAULT 'SUBMITTED',
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_submissions_lookup" ON "assignment_submissions"("tenant_id", "assignment_id", "student_id");

CREATE TABLE "question_bank" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "subject_id" UUID NOT NULL,
  "created_by" UUID NOT NULL,
  "question_type" "QuestionType" NOT NULL,
  "difficulty" "QuestionDifficulty" NOT NULL DEFAULT 'MEDIUM',
  "prompt_html" TEXT NOT NULL,
  "options_json" JSONB NOT NULL DEFAULT '[]',
  "correct_answer_json" JSONB,
  "default_marks" DECIMAL(6,2) NOT NULL DEFAULT 1,
  "tags" JSONB NOT NULL DEFAULT '[]',
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_question_bank_subject" ON "question_bank"("tenant_id", "subject_id");

CREATE TABLE "quizzes" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "title" VARCHAR(150) NOT NULL,
  "duration_minutes" INTEGER NOT NULL DEFAULT 30,
  "starts_at" TIMESTAMPTZ NOT NULL,
  "ends_at" TIMESTAMPTZ NOT NULL,
  "max_attempts" INTEGER NOT NULL DEFAULT 1,
  "shuffle_questions" BOOLEAN NOT NULL DEFAULT false,
  "negative_marking_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
  "publish_results_mode" "PublishResultsMode" NOT NULL DEFAULT 'MANUAL',
  "total_marks" DECIMAL(6,2) NOT NULL DEFAULT 0,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_quizzes_offering" ON "quizzes"("tenant_id", "course_offering_id");

CREATE TABLE "quiz_questions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "quiz_id" UUID NOT NULL REFERENCES "quizzes"("id") ON DELETE CASCADE,
  "question_id" UUID NOT NULL REFERENCES "question_bank"("id") ON DELETE CASCADE,
  "marks" DECIMAL(6,2) NOT NULL,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_quiz_questions_lookup" ON "quiz_questions"("tenant_id", "quiz_id", "sort_order");

CREATE TABLE "quiz_attempts" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "quiz_id" UUID NOT NULL REFERENCES "quizzes"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL,
  "started_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "submitted_at" TIMESTAMPTZ,
  "answers_json" JSONB NOT NULL DEFAULT '{}',
  "auto_score" DECIMAL(6,2) NOT NULL DEFAULT 0,
  "manual_score" DECIMAL(6,2) NOT NULL DEFAULT 0,
  "total_score" DECIMAL(6,2) NOT NULL DEFAULT 0,
  "tab_switches" INTEGER NOT NULL DEFAULT 0,
  "status" "QuizAttemptStatus" NOT NULL DEFAULT 'IN_PROGRESS',
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_quiz_attempts_lookup" ON "quiz_attempts"("tenant_id", "quiz_id", "student_id");

CREATE TABLE "live_sessions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "title" VARCHAR(150) NOT NULL,
  "provider" "LiveProvider" NOT NULL DEFAULT 'JITSI',
  "join_url" TEXT NOT NULL,
  "host_url_enc" TEXT,
  "starts_at" TIMESTAMPTZ NOT NULL,
  "duration_min" INTEGER NOT NULL DEFAULT 45,
  "recording_url" TEXT,
  "status" "LiveSessionStatus" NOT NULL DEFAULT 'SCHEDULED',
  "attendee_ids_json" JSONB NOT NULL DEFAULT '[]',
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_live_sessions_lookup" ON "live_sessions"("tenant_id", "course_offering_id", "starts_at");

-- === PostgreSQL RLS & lms_app grants for Milestone 3 ===
DO $$
DECLARE
  tbl TEXT;
  m3_tables TEXT[] := ARRAY[
    'course_modules',
    'lessons',
    'lesson_progress',
    'assignments',
    'assignment_submissions',
    'question_bank',
    'quizzes',
    'quiz_questions',
    'quiz_attempts',
    'live_sessions'
  ];
BEGIN
  FOREACH tbl IN ARRAY m3_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE %I TO lms_app;', tbl);
  END LOOP;
END $$;
