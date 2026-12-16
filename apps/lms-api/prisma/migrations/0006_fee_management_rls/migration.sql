-- Milestone 5 Part 5A: Fee Management (Integer Paisa + Gapless Receipt Sequences + RLS)

CREATE TYPE "FeePaymentProvider" AS ENUM ('PAYFAST', 'JAZZCASH', 'EASYPAISA', 'BANK_CHALLAN', 'CASH');
CREATE TYPE "FeeInvoiceStatus" AS ENUM ('ISSUED', 'PENDING_VERIFICATION', 'PARTIAL', 'PAID', 'OVERDUE', 'REJECTED', 'REVERSED');
CREATE TYPE "FeePaymentStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED', 'REVERSED');
CREATE TYPE "ChallanReviewStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

CREATE TABLE "fee_structures" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "name" VARCHAR(120) NOT NULL,
  "term_id" UUID NOT NULL,
  "class_id" UUID NOT NULL,
  "due_days_after_issue" INTEGER NOT NULL DEFAULT 15,
  "late_fee_paisa" BIGINT NOT NULL DEFAULT 0,
  "items_json" JSONB NOT NULL DEFAULT '[]',
  "total_paisa" BIGINT NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_fee_structures_lookup" ON "fee_structures"("tenant_id", "term_id", "class_id");

CREATE TABLE "fee_invoices" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_no" VARCHAR(40) NOT NULL,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "fee_structure_id" UUID REFERENCES "fee_structures"("id") ON DELETE SET NULL,
  "term_id" UUID NOT NULL,
  "billing_month" VARCHAR(40) NOT NULL,
  "due_date" DATE NOT NULL,
  "subtotal_paisa" BIGINT NOT NULL,
  "waiver_paisa" BIGINT NOT NULL DEFAULT 0,
  "late_fee_paisa" BIGINT NOT NULL DEFAULT 0,
  "total_paisa" BIGINT NOT NULL,
  "paid_paisa" BIGINT NOT NULL DEFAULT 0,
  "status" "FeeInvoiceStatus" NOT NULL DEFAULT 'ISSUED',
  "issued_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "paid_at" TIMESTAMPTZ,
  PRIMARY KEY ("id"),
  CONSTRAINT "fee_invoices_tenant_no_key" UNIQUE ("tenant_id", "invoice_no")
);
CREATE INDEX "idx_fee_invoices_student" ON "fee_invoices"("tenant_id", "student_id", "status");
CREATE INDEX "idx_fee_invoices_due" ON "fee_invoices"("tenant_id", "status", "due_date");

CREATE TABLE "fee_invoice_items" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "title" VARCHAR(120) NOT NULL,
  "amount_paisa" BIGINT NOT NULL,
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_fee_invoice_items_inv" ON "fee_invoice_items"("tenant_id", "invoice_id");

CREATE TABLE "fee_waivers" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "amount_paisa" BIGINT NOT NULL,
  "reason" VARCHAR(300) NOT NULL,
  "approved_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_fee_waivers_inv" ON "fee_waivers"("tenant_id", "invoice_id");

CREATE TABLE "fee_payments" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "provider" "FeePaymentProvider" NOT NULL,
  "amount_paisa" BIGINT NOT NULL,
  "status" "FeePaymentStatus" NOT NULL DEFAULT 'PENDING',
  "idempotency_key" VARCHAR(120) NOT NULL,
  "gateway_ref" VARCHAR(120),
  "raw_payload_json" JSONB,
  "paid_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "fee_payments_idempotent_key" UNIQUE ("tenant_id", "provider", "idempotency_key")
);
CREATE INDEX "idx_fee_payments_inv" ON "fee_payments"("tenant_id", "invoice_id");

CREATE TABLE "bank_challan_submissions" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "bank_name" VARCHAR(100) NOT NULL,
  "reference_no" VARCHAR(80) NOT NULL,
  "paid_date" DATE NOT NULL,
  "amount_paisa" BIGINT NOT NULL,
  "slip_storage_key" VARCHAR(255) NOT NULL,
  "status" "ChallanReviewStatus" NOT NULL DEFAULT 'PENDING',
  "reviewed_by" UUID,
  "rejection_reason" VARCHAR(300),
  "reviewed_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_challan_submissions_queue" ON "bank_challan_submissions"("tenant_id", "status", "created_at" DESC);

CREATE TABLE "tenant_receipt_sequences" (
  "tenant_id" UUID NOT NULL,
  "next_seq" INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY ("tenant_id")
);

CREATE TABLE "fee_receipts" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "receipt_no" VARCHAR(40) NOT NULL,
  "sequence_no" INTEGER NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "payment_id" UUID NOT NULL UNIQUE REFERENCES "fee_payments"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "amount_paisa" BIGINT NOT NULL,
  "provider" "FeePaymentProvider" NOT NULL,
  "verification_token" VARCHAR(80) NOT NULL,
  "issued_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "fee_receipts_no_key" UNIQUE ("tenant_id", "receipt_no"),
  CONSTRAINT "fee_receipts_seq_key" UNIQUE ("tenant_id", "sequence_no")
);

CREATE TABLE "fee_reversals" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "invoice_id" UUID NOT NULL REFERENCES "fee_invoices"("id") ON DELETE CASCADE,
  "payment_id" UUID REFERENCES "fee_payments"("id") ON DELETE SET NULL,
  "amount_paisa" BIGINT NOT NULL,
  "reason" VARCHAR(300) NOT NULL,
  "reversed_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_fee_reversals_inv" ON "fee_reversals"("tenant_id", "invoice_id");

-- === PostgreSQL RLS & lms_app grants for Milestone 5A ===
DO $$
DECLARE
  tbl TEXT;
  m5a_tables TEXT[] := ARRAY[
    'fee_structures',
    'fee_invoices',
    'fee_invoice_items',
    'fee_waivers',
    'fee_payments',
    'bank_challan_submissions',
    'tenant_receipt_sequences',
    'fee_receipts',
    'fee_reversals'
  ];
BEGIN
  FOREACH tbl IN ARRAY m5a_tables LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY;', tbl);
    EXECUTE format(
      'CREATE POLICY tenant_isolation_%I ON %I USING (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid) WITH CHECK (current_setting(''app.bypass_rls'', true) = ''true'' OR tenant_id = NULLIF(current_setting(''app.current_tenant_id'', true), '''')::uuid);',
      tbl, tbl
    );
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE %I TO lms_app;', tbl);
  END LOOP;
END $$;
