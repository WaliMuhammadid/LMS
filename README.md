# Multi-Tenant SaaS Learning Management System (LMS)

Production-grade multi-tenant LMS for K–12 Schools and Colleges/Universities, architected as two decoupled SaaS systems (see [docs/README.md](./docs/README.md)).

## Monorepo Structure (Milestones 1–4)

- `packages/shared` — Shared TypeScript types, Zod schemas (Auth, Provisioning, Academics, SIS, Bulk Imports, Courses/Assignments/Quizzes/Live Classes, Gradebook/Attendance/Calendar), HMAC-SHA256 & AES-256-GCM crypto helpers, grading & WCAG contrast utilities, and English/Urdu i18n dictionaries.
- `apps/lms-api` — NestJS REST API, Prisma ORM + PostgreSQL Row-Level Security (`FORCE ROW LEVEL SECURITY` + `lms_app` `NOBYPASSRLS` role), Tenant Resolver, HMAC Internal Provisioning API, Auth, 10-Role RBAC, Audit Logs, S3/R2 Presigned Uploads, Academic Structure & Timetable conflict checks, SIS, CSV Bulk Import, Courses/Assignments/Quizzes/Live Classes, and Gradebook/Results/Attendance/Calendar (`0001`–`0005` migrations).
- `apps/lms-worker` — BullMQ background workers for email dispatch, idempotent attendance absence alerts, and signed website usage webhooks.
- `apps/lms-web` — Next.js 15 App Router frontend matching approved Stitch Gate 1–4 designs with Light/Dark themes and full English (LTR) + Urdu (RTL) support (`/login`, `/dashboard`, `/teacher`, `/student`, `/academics`, `/academics/timetable`, `/students`, `/courses`, `/courses/[id]`, `/courses/[id]/assignments/[assignmentId]/grade`, `/courses/[id]/live`, `/quizzes/[id]/attempt`, `/gradebook`, `/gradebook/report-card`, `/attendance`, `/calendar`, `/settings/*`).

---

## Local Development Setup

1. Ensure **Node.js `>= 22`**, **npm `>= 10`**, **PostgreSQL 16**, and **Redis 7** are installed (plus an S3/R2-compatible bucket or MinIO instance if testing file uploads locally).
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client, apply migrations + RLS policies, and seed demo institutions (`Crescent Grammar School` & `Beaconhouse Tech College`):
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
7. Open the LMS in your browser:
   - Tenant 1 (K–12): `http://crescent-grammar.localhost:3000/login` (or `http://localhost:3000/login`)
   - Tenant 2 (College): `http://beaconhouse-tech.localhost:3000/login`

---

## Demo Seed Credentials

| Tenant | Subdomain Slug | Mode | Admin Email | Password |
|---|---|---|---|---|
| **Crescent Grammar School** | `crescent-grammar` | `K12_SCHOOL` | `tariq@crescent.edu.pk` | `AdminPass123!` |
| **Beaconhouse Tech College** | `beaconhouse-tech` | `COLLEGE_UNIVERSITY` | `dean@btc.edu.pk` | `AdminPass123!` |
