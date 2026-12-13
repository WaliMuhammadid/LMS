# Multi-Tenant SaaS Learning Management System (LMS)

Production-grade multi-tenant LMS for K–12 Schools and Colleges/Universities, architected as two decoupled SaaS systems (see [docs/README.md](./docs/README.md)).

## Monorepo Structure (Milestones 1, 2 & 3)

- `packages/shared` — Shared TypeScript types, Zod schemas (Auth, Provisioning, Academics, SIS, Bulk Imports, Courses/Assignments/Quizzes/Live Classes), HMAC-SHA256 & AES-256-GCM crypto helpers, WCAG contrast utilities, and English/Urdu i18n dictionaries.
- `apps/lms-api` — NestJS REST API, Prisma ORM + PostgreSQL Row-Level Security (`FORCE ROW LEVEL SECURITY` + `lms_app` `NOBYPASSRLS` role), Tenant Resolver, HMAC Internal Provisioning API, Auth, 10-Role RBAC, Audit Logs, S3/R2 Presigned Uploads, Academic Structure & Timetable conflict checks, SIS, CSV Bulk Import, and Courses/Content/Assignments/Quizzes/Live Classes (`0001`–`0004` migrations).
- `apps/lms-worker` — BullMQ background workers for email dispatch and signed website usage webhooks.
- `apps/lms-web` — Next.js 15 App Router frontend matching Stitch Gate 1, Gate 2 & Gate 3 designs with Light/Dark themes and full English (LTR) + Urdu (RTL) support (`/login`, `/dashboard`, `/teacher`, `/student`, `/academics`, `/academics/timetable`, `/students`, `/courses`, `/courses/[id]`, `/courses/[id]/assignments/[assignmentId]/grade`, `/courses/[id]/live`, `/quizzes/[id]/attempt`, `/settings/*`).

---

## Local Setup (Docker Compose — Exact Step-by-Step)

1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Start all services (PostgreSQL 16, Redis 7, MinIO + bucket init, `lms-api`, `lms-worker`, `lms-web`) — `lms-api` automatically runs `prisma migrate deploy` on boot:
   ```bash
   docker compose up --build -d
   ```
3. Run database migrations explicitly (if needed) and seed demo institutions (`Crescent Grammar School` & `Beaconhouse Tech College`):
   ```bash
   docker compose exec lms-api npx prisma migrate deploy --schema=apps/lms-api/prisma/schema.prisma
   docker compose exec lms-api npm run prisma:seed --workspace=@lms/api
   ```
4. Run the **real PostgreSQL RLS isolation integration test** (using Testcontainers, or point `INTEGRATION_DATABASE_URL` to your running `docker-compose` Postgres):
   ```bash
   # Option A: Testcontainers (Docker daemon running)
   npm run test:integration

   # Option B: Against running docker-compose Postgres
   INTEGRATION_DATABASE_URL="postgresql://lms_user:lms_pass@localhost:5432/lms_db?schema=public" npm run test:integration
   ```
5. Open the LMS in your browser:
   - Tenant 1 (K–12): `http://crescent-grammar.localhost:3000/login` (or `http://localhost:3000/login`)
   - Tenant 2 (College): `http://beaconhouse-tech.localhost:3000/login`
   - MinIO Console: `http://localhost:9001` (`minioadmin` / `minioadmin`)

---

## Local Development (Without Full Container App Stack)

1. Ensure Node.js `>= 22` and npm `>= 10` are installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start backing services only (if using Docker for DB/Redis/MinIO):
   ```bash
   docker compose up -d postgres redis minio minio-init
   ```
4. Generate Prisma client, apply migrations + RLS policies, and seed data:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
5. Run typecheck, tests, and builds:
   ```bash
   npm run typecheck
   npm run test
   npm run build
   ```
6. Start services in dev mode:
   ```bash
   npm run dev:api
   npm run dev:worker
   npm run dev:web
   ```

---

## Demo Seed Credentials

| Tenant | Subdomain Slug | Mode | Admin Email | Password |
|---|---|---|---|---|
| **Crescent Grammar School** | `crescent-grammar` | `K12_SCHOOL` | `tariq@crescent.edu.pk` | `AdminPass123!` |
| **Beaconhouse Tech College** | `beaconhouse-tech` | `COLLEGE_UNIVERSITY` | `dean@btc.edu.pk` | `AdminPass123!` |
