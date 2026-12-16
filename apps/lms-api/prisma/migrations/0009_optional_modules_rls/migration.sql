-- Milestone 6 Part 6B: Optional Plan-Gated Modules (Library, Transport, Hostel) + RLS

CREATE TYPE "LibraryLoanStatus" AS ENUM ('ISSUED', 'RETURNED', 'OVERDUE');
CREATE TYPE "TransportVehicleStatus" AS ENUM ('ACTIVE', 'MAINTENANCE', 'INACTIVE');
CREATE TYPE "GatePassStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

CREATE TABLE "library_books" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "isbn" VARCHAR(30) NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "author" VARCHAR(120) NOT NULL,
  "category" VARCHAR(80) NOT NULL,
  "total_copies" INT NOT NULL,
  "available_copies" INT NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "library_books_tenant_isbn_key" UNIQUE ("tenant_id", "isbn")
);

CREATE TABLE "library_loans" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "book_id" UUID NOT NULL REFERENCES "library_books"("id") ON DELETE CASCADE,
  "borrower_user_id" UUID NOT NULL,
  "borrower_name" VARCHAR(120) NOT NULL,
  "borrower_role" VARCHAR(40) NOT NULL,
  "issued_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "due_date" DATE NOT NULL,
  "returned_at" TIMESTAMPTZ,
  "fine_paisa" INT NOT NULL DEFAULT 0,
  "status" "LibraryLoanStatus" NOT NULL DEFAULT 'ISSUED',
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_library_loans_borrower" ON "library_loans"("tenant_id", "borrower_user_id");

CREATE TABLE "transport_vehicles" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "vehicle_code" VARCHAR(40) NOT NULL,
  "registration_no" VARCHAR(40) NOT NULL,
  "driver_name" VARCHAR(120) NOT NULL,
  "driver_phone" VARCHAR(30) NOT NULL,
  "seat_capacity" INT NOT NULL,
  "status" "TransportVehicleStatus" NOT NULL DEFAULT 'ACTIVE',
  PRIMARY KEY ("id"),
  CONSTRAINT "transport_vehicles_tenant_code_key" UNIQUE ("tenant_id", "vehicle_code")
);

CREATE TABLE "transport_routes" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "route_code" VARCHAR(30) NOT NULL,
  "name" VARCHAR(120) NOT NULL,
  "vehicle_id" UUID NOT NULL REFERENCES "transport_vehicles"("id") ON DELETE CASCADE,
  "stops_json" JSONB NOT NULL DEFAULT '[]',
  "monthly_fee_paisa" INT NOT NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "transport_routes_tenant_code_key" UNIQUE ("tenant_id", "route_code")
);

CREATE TABLE "transport_assignments" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "route_id" UUID NOT NULL REFERENCES "transport_routes"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "rider_name" VARCHAR(120) NOT NULL,
  "rider_role" VARCHAR(20) NOT NULL,
  "pickup_stop" VARCHAR(100) NOT NULL,
  "assigned_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "transport_assignments_tenant_user_key" UNIQUE ("tenant_id", "user_id")
);

CREATE TABLE "hostel_buildings" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "name" VARCHAR(100) NOT NULL,
  "warden_name" VARCHAR(120) NOT NULL,
  "gender_scope" VARCHAR(20) NOT NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "hostel_buildings_tenant_name_key" UNIQUE ("tenant_id", "name")
);

CREATE TABLE "hostel_rooms" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "building_id" UUID NOT NULL REFERENCES "hostel_buildings"("id") ON DELETE CASCADE,
  "room_number" VARCHAR(20) NOT NULL,
  "bed_capacity" INT NOT NULL,
  "occupied_beds" INT NOT NULL DEFAULT 0,
  "monthly_fee_paisa" INT NOT NULL,
  PRIMARY KEY ("id"),
  CONSTRAINT "hostel_rooms_unique_key" UNIQUE ("tenant_id", "building_id", "room_number")
);

CREATE TABLE "hostel_allocations" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "room_id" UUID NOT NULL REFERENCES "hostel_rooms"("id") ON DELETE CASCADE,
  "student_id" UUID NOT NULL,
  "student_user_id" UUID NOT NULL,
  "student_name" VARCHAR(120) NOT NULL,
  "allocated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id"),
  CONSTRAINT "hostel_allocations_tenant_student_key" UNIQUE ("tenant_id", "student_id")
);

CREATE TABLE "hostel_gate_passes" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "tenant_id" UUID NOT NULL,
  "student_id" UUID NOT NULL,
  "student_user_id" UUID NOT NULL,
  "student_name" VARCHAR(120) NOT NULL,
  "room_label" VARCHAR(80) NOT NULL,
  "leave_window" VARCHAR(100) NOT NULL,
  "reason" TEXT NOT NULL,
  "status" "GatePassStatus" NOT NULL DEFAULT 'PENDING',
  "decided_by_user_id" UUID,
  "decided_by_name" VARCHAR(120),
  "decided_at" TIMESTAMPTZ,
  "review_notes" TEXT,
  "parent_notified_at" TIMESTAMPTZ,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("id")
);
CREATE INDEX "idx_hostel_gate_passes_student" ON "hostel_gate_passes"("tenant_id", "student_user_id");

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'library_books',
    'library_loans',
    'transport_vehicles',
    'transport_routes',
    'transport_assignments',
    'hostel_buildings',
    'hostel_rooms',
    'hostel_allocations',
    'hostel_gate_passes'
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
