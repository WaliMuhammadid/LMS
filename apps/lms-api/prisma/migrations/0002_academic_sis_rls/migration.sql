-- Milestone 2: Academic Structure, SIS & RLS Policies

CREATE TYPE "DegreeType" AS ENUM ('K12', 'INTERMEDIATE', 'BS', 'MS');
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');
CREATE TYPE "AdmissionStatus" AS ENUM ('DRAFT', 'APPLIED', 'UNDER_REVIEW', 'ADMITTED', 'REJECTED');
CREATE TYPE "EnrollmentStatus" AS ENUM ('ACTIVE', 'PROMOTED', 'TRANSFERRED', 'GRADUATED', 'WITHDRAWN');
CREATE TYPE "GuardianRelation" AS ENUM ('FATHER', 'MOTHER', 'GUARDIAN');

CREATE TABLE "campuses" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "name" VARCHAR(120) NOT NULL,
  "code" VARCHAR(20) NOT NULL,
  "address" VARCHAR(250),
  "is_main" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "campuses_tenant_code_key" UNIQUE ("tenant_id", "code")
);

CREATE TABLE "departments" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "campus_id" UUID NOT NULL REFERENCES "campuses"("id") ON DELETE CASCADE,
  "name" VARCHAR(120) NOT NULL,
  "code" VARCHAR(20) NOT NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "departments_tenant_code_key" UNIQUE ("tenant_id", "code")
);
CREATE INDEX "idx_departments_tenant_campus" ON "departments"("tenant_id", "campus_id");

CREATE TABLE "programs" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "department_id" UUID NOT NULL REFERENCES "departments"("id") ON DELETE CASCADE,
  "name" VARCHAR(120) NOT NULL,
  "degree_type" "DegreeType" NOT NULL DEFAULT 'K12',
  "total_semesters" INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_programs_tenant_dept" ON "programs"("tenant_id", "department_id");

CREATE TABLE "academic_years" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "name" VARCHAR(40) NOT NULL,
  "start_date" DATE NOT NULL,
  "end_date" DATE NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id"),
  CONSTRAINT "academic_years_tenant_name_key" UNIQUE ("tenant_id", "name")
);

CREATE TABLE "terms" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "academic_year_id" UUID NOT NULL REFERENCES "academic_years"("id") ON DELETE CASCADE,
  "name" VARCHAR(60) NOT NULL,
  "start_date" DATE NOT NULL,
  "end_date" DATE NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_terms_tenant_year" ON "terms"("tenant_id", "academic_year_id");

CREATE TABLE "classes" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "program_id" UUID REFERENCES "programs"("id") ON DELETE SET NULL,
  "name" VARCHAR(80) NOT NULL,
  "level_order" INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_classes_tenant_order" ON "classes"("tenant_id", "level_order");

CREATE TABLE "sections" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "class_id" UUID NOT NULL REFERENCES "classes"("id") ON DELETE CASCADE,
  "name" VARCHAR(40) NOT NULL,
  "capacity" INTEGER NOT NULL DEFAULT 35,
  "homeroom_teacher_name" VARCHAR(120),
  PRIMARY KEY ("id"),
  CONSTRAINT "sections_tenant_class_name_key" UNIQUE ("tenant_id", "class_id", "name")
);

CREATE TABLE "subjects" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "department_id" UUID REFERENCES "departments"("id") ON DELETE SET NULL,
  "code" VARCHAR(30) NOT NULL,
  "name" VARCHAR(120) NOT NULL,
  "name_ur" VARCHAR(120),
  "credit_hours" DECIMAL(4,1) NOT NULL DEFAULT 3.0,
  "is_elective" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id"),
  CONSTRAINT "subjects_tenant_code_key" UNIQUE ("tenant_id", "code")
);

CREATE TABLE "course_offerings" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "term_id" UUID NOT NULL REFERENCES "terms"("id") ON DELETE CASCADE,
  "section_id" UUID NOT NULL REFERENCES "sections"("id") ON DELETE CASCADE,
  "subject_id" UUID NOT NULL REFERENCES "subjects"("id") ON DELETE CASCADE,
  "teacher_id" UUID,
  "teacher_name" VARCHAR(120),
  PRIMARY KEY ("id"),
  CONSTRAINT "course_offerings_unique" UNIQUE ("tenant_id", "term_id", "section_id", "subject_id")
);

CREATE TABLE "timetable_slots" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "course_offering_id" UUID NOT NULL REFERENCES "course_offerings"("id") ON DELETE CASCADE,
  "day_of_week" INTEGER NOT NULL,
  "start_time" VARCHAR(5) NOT NULL,
  "end_time" VARCHAR(5) NOT NULL,
  "room_name" VARCHAR(60) NOT NULL,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_timetable_tenant_day" ON "timetable_slots"("tenant_id", "day_of_week", "start_time");

CREATE TABLE "students" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL REFERENCES "tenants"("id") ON DELETE CASCADE,
  "admission_no" VARCHAR(40) NOT NULL,
  "roll_no" VARCHAR(40),
  "full_name" VARCHAR(150) NOT NULL,
  "full_name_ur" VARCHAR(150),
  "dob" DATE NOT NULL,
  "gender" "Gender" NOT NULL,
  "bform_cnic" VARCHAR(30),
  "blood_group" VARCHAR(10),
  "admission_status" "AdmissionStatus" NOT NULL DEFAULT 'ADMITTED',
  "admission_date" DATE NOT NULL,
  "documents_json" JSONB NOT NULL DEFAULT '[]',
  "qr_code_token" VARCHAR(80) NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "students_tenant_adm_key" UNIQUE ("tenant_id", "admission_no")
);
CREATE INDEX "idx_students_tenant_status" ON "students"("tenant_id", "admission_status");

CREATE TABLE "guardians" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "full_name" VARCHAR(150) NOT NULL,
  "phone" VARCHAR(25) NOT NULL,
  "email" VARCHAR(180),
  "cnic" VARCHAR(30),
  "occupation" VARCHAR(100),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_guardians_tenant_phone" ON "guardians"("tenant_id", "phone");

CREATE TABLE "student_guardians" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "guardian_id" UUID NOT NULL REFERENCES "guardians"("id") ON DELETE CASCADE,
  "relation" "GuardianRelation" NOT NULL,
  "is_primary_contact" BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY ("id"),
  CONSTRAINT "student_guardians_unique" UNIQUE ("tenant_id", "student_id", "guardian_id")
);

CREATE TABLE "enrollments" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "academic_year_id" UUID NOT NULL REFERENCES "academic_years"("id") ON DELETE CASCADE,
  "campus_id" UUID NOT NULL REFERENCES "campuses"("id") ON DELETE CASCADE,
  "class_id" UUID NOT NULL REFERENCES "classes"("id") ON DELETE CASCADE,
  "section_id" UUID NOT NULL REFERENCES "sections"("id") ON DELETE CASCADE,
  "status" "EnrollmentStatus" NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_enrollments_tenant_year_sec" ON "enrollments"("tenant_id", "academic_year_id", "section_id");

-- === PostgreSQL Row-Level Security (RLS) Policies for Milestone 2 ===
DO $$
DECLARE
  tbl TEXT;
  m2_tables TEXT[] := ARRAY[
    'campuses',
    'departments',
    'programs',
    'academic_years',
    'terms',
    'classes',
    'sections',
    'subjects',
    'course_offerings',
    'timetable_slots',
    'students',
    'guardians',
    'student_guardians',
    'enrollments'
  ];
BEGIN
  FOREACH tbl IN ARRAY m2_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
  END LOOP;
END $$;
