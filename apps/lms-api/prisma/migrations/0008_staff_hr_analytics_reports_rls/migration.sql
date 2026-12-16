-- Milestone 6 Part 6A: Staff/HR, Payroll, Reports, Backups & Usage Sync + RLS Policies

CREATE TYPE "StaffEmploymentStatus" AS ENUM ('ACTIVE', 'ON_LEAVE', 'INACTIVE');
CREATE TYPE "StaffLeaveType" AS ENUM ('ANNUAL', 'SICK', 'CASUAL', 'UNPAID');
CREATE TYPE "StaffLeaveStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');
CREATE TYPE "PayrollRunStatus" AS ENUM ('DRAFT', 'PROCESSED', 'RELEASED');
CREATE TYPE "ReportFormat" AS ENUM ('PDF', 'XLSX');
CREATE TYPE "ReportExportStatus" AS ENUM ('QUEUED', 'READY', 'FAILED');
CREATE TYPE "BackupExportStatus" AS ENUM ('QUEUED', 'COMPLETED', 'EXPIRED', 'FAILED');

CREATE TABLE "staff_profiles" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "staff_code" VARCHAR(40) NOT NULL,
  "full_name" VARCHAR(120) NOT NULL,
  "email" VARCHAR(160) NOT NULL,
  "phone" VARCHAR(30),
  "department_id" UUID,
  "designation" VARCHAR(100) NOT NULL,
  "role_code" VARCHAR(50) NOT NULL,
  "status" "StaffEmploymentStatus" NOT NULL DEFAULT 'ACTIVE',
  "joining_date" DATE NOT NULL,
  "weekly_workload_periods" INT NOT NULL DEFAULT 18,
  "weekly_workload_target" INT NOT NULL DEFAULT 24,
  "base_salary_paisa" INT NOT NULL,
  "house_rent_paisa" INT NOT NULL DEFAULT 0,
  "medical_allowance_paisa" INT NOT NULL DEFAULT 0,
  "other_allowances_paisa" INT NOT NULL DEFAULT 0,
  "income_tax_paisa" INT NOT NULL DEFAULT 0,
  "eobi_paisa" INT NOT NULL DEFAULT 0,
  "bank_name" VARCHAR(100) NOT NULL,
  "bank_account_enc" TEXT NOT NULL,
  "bank_account_last4" VARCHAR(4) NOT NULL,
  "annual_leave_balance" INT NOT NULL DEFAULT 15,
  "sick_leave_balance" INT NOT NULL DEFAULT 10,
  "casual_leave_balance" INT NOT NULL DEFAULT 5,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "staff_profiles_tenant_user_key" UNIQUE ("tenant_id", "user_id"),
  CONSTRAINT "staff_profiles_tenant_code_key" UNIQUE ("tenant_id", "staff_code")
);
CREATE INDEX "idx_staff_profiles_status" ON "staff_profiles"("tenant_id", "status");

CREATE TABLE "staff_leave_requests" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "staff_id" UUID NOT NULL REFERENCES "staff_profiles"("id") ON DELETE CASCADE,
  "leave_type" "StaffLeaveType" NOT NULL,
  "start_date" DATE NOT NULL,
  "end_date" DATE NOT NULL,
  "days_count" INT NOT NULL,
  "reason" TEXT NOT NULL,
  "status" "StaffLeaveStatus" NOT NULL DEFAULT 'PENDING',
  "reviewed_by_user_id" UUID,
  "reviewed_at" TIMESTAMPTZ,
  "review_notes" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_staff_leave_requests_lookup" ON "staff_leave_requests"("tenant_id", "status", "created_at" DESC);

CREATE TABLE "payroll_runs" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "month_key" VARCHAR(7) NOT NULL,
  "status" "PayrollRunStatus" NOT NULL DEFAULT 'DRAFT',
  "total_gross_paisa" INT NOT NULL DEFAULT 0,
  "total_deductions_paisa" INT NOT NULL DEFAULT 0,
  "total_net_paisa" INT NOT NULL DEFAULT 0,
  "staff_count" INT NOT NULL DEFAULT 0,
  "processed_by_user_id" UUID,
  "released_by_user_id" UUID,
  "released_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "payroll_runs_tenant_month_key" UNIQUE ("tenant_id", "month_key")
);

CREATE TABLE "payslips" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "payroll_run_id" UUID NOT NULL REFERENCES "payroll_runs"("id") ON DELETE CASCADE,
  "staff_id" UUID NOT NULL REFERENCES "staff_profiles"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "staff_code" VARCHAR(40) NOT NULL,
  "staff_name" VARCHAR(120) NOT NULL,
  "designation" VARCHAR(100) NOT NULL,
  "bank_name" VARCHAR(100) NOT NULL,
  "bank_account_last4" VARCHAR(4) NOT NULL,
  "basic_salary_paisa" INT NOT NULL,
  "house_rent_paisa" INT NOT NULL DEFAULT 0,
  "medical_allowance_paisa" INT NOT NULL DEFAULT 0,
  "other_allowances_paisa" INT NOT NULL DEFAULT 0,
  "income_tax_paisa" INT NOT NULL DEFAULT 0,
  "eobi_paisa" INT NOT NULL DEFAULT 0,
  "other_deductions_paisa" INT NOT NULL DEFAULT 0,
  "gross_paisa" INT NOT NULL,
  "total_deductions_paisa" INT NOT NULL,
  "net_pay_paisa" INT NOT NULL,
  "status" "PayrollRunStatus" NOT NULL DEFAULT 'PROCESSED',
  "released_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "payslips_run_staff_key" UNIQUE ("tenant_id", "payroll_run_id", "staff_id")
);
CREATE INDEX "idx_payslips_user" ON "payslips"("tenant_id", "user_id");

CREATE TABLE "report_export_jobs" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "requested_by_user_id" UUID NOT NULL,
  "requested_by_role" VARCHAR(50) NOT NULL,
  "report_type" VARCHAR(60) NOT NULL,
  "format" "ReportFormat" NOT NULL,
  "filters_json" JSONB NOT NULL DEFAULT '{}',
  "status" "ReportExportStatus" NOT NULL DEFAULT 'READY',
  "file_key" VARCHAR(255),
  "file_name" VARCHAR(180) NOT NULL,
  "row_count" INT NOT NULL DEFAULT 0,
  "error_message" TEXT,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "completed_at" TIMESTAMPTZ,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_report_export_jobs_lookup" ON "report_export_jobs"("tenant_id", "created_at" DESC);

CREATE TABLE "tenant_backup_archives" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "created_by_user_id" UUID NOT NULL,
  "scope" VARCHAR(40) NOT NULL,
  "encryption_alg" VARCHAR(30) NOT NULL DEFAULT 'AES-256-GCM',
  "file_key" VARCHAR(255) NOT NULL,
  "size_bytes" INT NOT NULL DEFAULT 0,
  "checksum_sha256" VARCHAR(64) NOT NULL,
  "status" "BackupExportStatus" NOT NULL DEFAULT 'COMPLETED',
  "expires_at" TIMESTAMPTZ NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_tenant_backup_archives_lookup" ON "tenant_backup_archives"("tenant_id", "created_at" DESC);

CREATE TABLE "website_usage_sync_logs" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "sync_date" VARCHAR(10) NOT NULL,
  "active_students" INT NOT NULL,
  "active_teachers" INT NOT NULL,
  "storage_bytes" BIGINT NOT NULL,
  "status" VARCHAR(20) NOT NULL,
  "response_code" INT,
  "synced_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "website_usage_sync_logs_tenant_date_key" UNIQUE ("tenant_id", "sync_date")
);

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'staff_profiles',
    'staff_leave_requests',
    'payroll_runs',
    'payslips',
    'report_export_jobs',
    'tenant_backup_archives',
    'website_usage_sync_logs'
  ]
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS tenant_isolation ON %I', t);
    EXECUTE format(
      'CREATE POLICY tenant_isolation ON %I USING (tenant_id = current_setting(''app.current_tenant_id'', true)::uuid) WITH CHECK (tenant_id = current_setting(''app.current_tenant_id'', true)::uuid)',
      t
    );
  END LOOP;
END $$;
