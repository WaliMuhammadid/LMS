# 02 — Technical Requirements Document (TRD)

## 1. System Architecture Overview

The platform follows a **Two-System Decoupled SaaS Architecture** deployed on **Managed Cloud Containers** (Docker on Railway / DigitalOcean App Platform) with strict database and authentication separation:

```mermaid
flowchart LR
    subgraph PublicWeb["System 2: Marketing & Subscription Website"]
        WUI["Docker: marketing-web\nNext.js (lmsplatform.com)"]
        WDB[("Managed PostgreSQL\nbilling_db")]
        WUI --- WDB
    end

    subgraph LMSApp["System 1: Multi-Tenant LMS Application"]
        LUI["Docker: lms-web\nNext.js (*.lmsplatform.com / custom)"]
        LAPI["Docker: lms-api\nNestJS Core API + WebSockets"]
        LWRK["Docker: lms-worker\nBullMQ Workers (PDF, Alerts, Imports)"]
        LDB[("Managed PostgreSQL\nlms_db + RLS")]
        REDIS[("Managed Redis\n(Cache, Queues, Sessions)")]
        R2[("Cloudflare R2 / S3\n(Files, Videos, Receipts)")]
        LUI --> LAPI
        LAPI --> LDB
        LAPI --> REDIS
        LAPI --> R2
        LWRK --> REDIS
        LWRK --> LDB
        LWRK --> R2
    end

    WUI -- "Signed Provisioning &\nLifecycle API (HMAC + API Key)" --> LAPI
    LAPI -- "Signed Usage &\nStatus Webhooks (HMAC)" --> WUI
```

### Key Architectural Principles
1. **Zero Shared Database / Zero Cross-DB Foreign Keys:** `Website DB (billing_db)` and `LMS DB (lms_db)` are physically separate Managed PostgreSQL databases. They reference each other strictly via `tenant_id` (UUID) and `subscription_id` (UUID).
2. **Zero Shared Passwords:** User credentials (Argon2id hashes), OTPs, 2FA secrets, and sessions for institution users live **exclusively** inside `lms_db`. Website billing owners have separate credentials inside `billing_db`.
3. **LMS Built First:** The LMS exposes idempotent internal provisioning and subscription-enforcement APIs from day one. When the Marketing Website is built in the second stage, it plugs directly into those endpoints.

---

## 2. Recommended Tech Stack & Justification

| Layer | Choice | Justification |
|---|---|---|
| **Language** | **TypeScript** (end-to-end) | Shared DTO types/Zod schemas across frontends and NestJS backend; strong static safety for multi-tenant code. |
| **LMS Frontend** | **Next.js 15 (App Router) + Tailwind CSS + shadcn/ui + next-intl** | Containerized (`output: "standalone"`), wildcard subdomain & custom-domain middleware routing, SSR/RSC speed, native Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`) for seamless **English LTR / Urdu RTL**, WCAG-friendly Radix primitives. |
| **Website Frontend & BFF** | **Next.js 15 (App Router)** | SEO-optimized landing/pricing pages, Server Actions/Route Handlers for checkout & customer billing portal, containerized alongside LMS for unified ops. |
| **LMS Backend API** | **NestJS (Node.js 22 LTS, Fastify/Express)** | Modular monolith architecture (21 cleanly bounded modules), built-in Guards/Interceptors for RBAC + Tenant Context + Plan Enforcement, OpenAPI/Swagger generation, WebSocket gateway for chat/notifications. |
| **ORM / Query Layer** | **Prisma ORM** (with PostgreSQL RLS middleware) | Type-safe migrations, schema clarity across 50+ tables, plus raw `$executeRaw` session variable injection (`SET LOCAL app.current_tenant_id`) for PostgreSQL Row-Level Security. |
| **Databases** | **Managed PostgreSQL 16 (Railway / DigitalOcean)** | ACID compliance for fees/grades, native Row-Level Security (RLS), JSONB for flexible settings/rubrics, full-text search, predictable flat monthly pricing with automated daily backups. |
| **Cache, Queues & Realtime** | **Managed Redis + BullMQ** | Co-located private-network Redis for fast tenant/RBAC permission caching, exam timer state, Socket.io Redis adapter, and reliable background jobs (PDF report cards, CSV imports, Email/SMS/WhatsApp fan-out). |
| **Object Storage** | **Cloudflare R2 (S3-compatible)** | Zero egress fees (critical for video lessons, student submissions, PDF transcripts, and bank challan images), presigned URL uploads/downloads. |
| **Search & Export** | **PostgreSQL FTS + Puppeteer/Playwright-PDF & ExcelJS** | Zero extra search infra needed up to 500 institutions; crisp Unicode/Urdu Nastaliq PDF generation via Chromium headless rendering inside `lms-worker` + streaming Excel exports. |
| **Auth & Security** | **Argon2id + JWT (short-lived) + Refresh Rotation + TOTP (`otplib`) + OIDC/SAML-ready** | Industry-best password hashing, multi-device session revocation, 2FA, and enterprise SSO pluggability. |
| **Observability (Lean)** | **Sentry + Pino Structured JSON Logs + Uptime Checks** | Low-cost error tracking across all 4 Docker containers, searchable stdout logs in PaaS console, and uptime alerts without heavy APM bills. |

---

## 3. Multi-Tenancy Architecture & Justification

### Evaluated Options
1. **Database-per-tenant:** Strongest physical isolation, but 500 institutions = 500 connection pools, painful schema migrations, and high managed DB costs.
2. **Schema-per-tenant (PostgreSQL schemas):** Better cost, but Prisma/migration tooling across 500 schemas slows CI/CD and bloats Postgres catalog/prepared statements.
3. **Shared Database + `tenant_id` Column + PostgreSQL Row-Level Security (RLS) [RECOMMENDED]:**
   - Every tenant-scoped table includes `tenant_id UUID NOT NULL` with composite indexes starting with `(tenant_id, ...)`.
   - **Defense-in-Depth:** Both NestJS Prisma middleware **and** PostgreSQL RLS policies (`USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid)`) enforce isolation inside a transaction. Even if a developer forgets a `where: { tenantId }` clause, PostgreSQL blocks cross-tenant reads/writes at the engine level.
   - **Enterprise Escape Hatch:** Because `tenant_id` is abstracted via a `TenantConnectionService`, a future mega-enterprise tenant (e.g., provincial education board) can be moved to a dedicated database shard with zero application rewrites.

### Tenant Resolution Flow
1. Request arrives at `{slug}.lmsplatform.com` or custom domain `lms.school.edu.pk`.
2. Next.js middleware / NestJS `TenantResolverMiddleware` looks up host -> `tenant_id` in Redis (cached 5 min, fallback to DB `tenants` / `tenant_domains`).
3. Middleware checks `tenant.status` (`ACTIVE`, `TRIAL`, `GRACE_PERIOD`, `SUSPENDED`, `CANCELLED`).
4. If `SUSPENDED` or `CANCELLED`, non-billing/non-status requests return `403 TENANT_SUSPENDED` with clear UI banner and billing portal link.

---

## 4. Two-System Hosting Topology (Managed Cloud Containers — Lean SaaS)

All four application services run as **Docker containers** on **Railway** or **DigitalOcean App Platform** (zero Vercel/Neon serverless lock-in, predictable startup pricing, and private networking between containers and databases):
- **`lms-web` (Docker / Next.js Standalone):** Serves wildcard `*.lmsplatform.com` and verified custom domains (`lms.school.edu.pk`).
- **`lms-api` (Docker / NestJS):** Serves REST API (`/api/v1`, `/internal/v1`) and persistent Socket.io WebSockets.
- **`lms-worker` (Docker / BullMQ + Chromium):** Processes background queues (PDF report cards/challans, CSV bulk imports, Email/SMS/WhatsApp dispatch, daily DB-to-R2 backup snapshots).
- **`marketing-web` (Docker / Next.js Standalone):** Serves System 2 (`lmsplatform.com`) — public marketing, checkout, Customer Billing Portal, and SaaS Super-Admin Console.
- **Managed PostgreSQL & Redis:** Two isolated Managed PostgreSQL databases (`lms_db` and `billing_db`) + Managed Redis in the same cloud region for sub-2ms private-network latency.
- **Cloudflare (Free/Pro):** DNS, Wildcard SSL (`*.lmsplatform.com`), Custom Hostnames (Cloudflare for SaaS for custom school domains), basic WAF/rate-limiting, CDN, and **Cloudflare R2** object storage.

---

## 5. Scalability & Performance Targets

### Performance SLAs
| Operation | Target (P50) | Target (P95) | Strategy |
|---|---|---|---|
| Standard API Read (list/detail) | < 60 ms | < 200 ms | Composite `(tenant_id, ...)` indexes + Redis tenant/RBAC cache |
| Standard API Write (attendance/grade) | < 100 ms | < 300 ms | Batched SQL upserts; async notification dispatch via BullMQ |
| LMS Dashboard SSR / LCP | < 1.2 s | < 2.5 s | RSC streaming, Cloudflare CDN asset caching, skeleton states |
| Timed Exam Auto-Save | < 50 ms | < 150 ms | Redis hash buffer flushed asynchronously to PostgreSQL |
| Report Card / Transcript PDF | < 3 s (single) | Async job (bulk) | BullMQ worker + R2 signed URL download |
| Concurrent Exam Takers | 5,000+ simultaneous | Zero dropped answers | Stateless NestJS container replicas + Redis answer buffer |

### Scalability Path
- **Launch / Lean Phase (0–50 Tenants):** 1 container per service (`lms-web`, `lms-api`, `lms-worker`, `marketing-web`), starter Managed Postgres & Redis (~$65–$140/mo total baseline; see [13-deployment-and-devops-plan.md](./13-deployment-and-devops-plan.md)).
- **Growth Phase (50–500+ Tenants):** Scale `lms-api` and `lms-worker` container replicas horizontally, upgrade Managed Postgres + add read-replica for analytics/reports, partition `audit_logs` & `notifications` by month.

---

## 6. Subscription Limit & Module Enforcement Engine

Every tenant maintains a cached `TenantEntitlements` snapshot in LMS DB + Redis (updated via Website webhooks/sync):
- **Hard Limits Checked on Create/Invite/Upload:**
  - `max_students` (active/enrolled students)
  - `max_teachers` (active teacher accounts)
  - `max_storage_bytes` (sum of R2 objects per tenant)
  - `enabled_modules` (`['LIBRARY', 'TRANSPORT', 'HOSTEL', 'LIVE_CLASSES_ZOOM', 'WHATSAPP']`)
- **Graceful Degradation on Downgrade/Expiry:**
  - Existing data is **never deleted** on downgrade or expiry.
  - Exceeding seat/storage limits blocks **new** additions until usage is reduced or plan is upgraded.
  - `GRACE_PERIOD` (e.g., 7 days): full read/write with prominent admin banner.
  - `SUSPENDED`: read-only archive export for Admin or locked login with clear renewal instructions pointing to the Website Billing Portal.
