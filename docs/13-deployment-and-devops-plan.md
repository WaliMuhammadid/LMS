# 13 — Deployment & DevOps Plan (Managed Cloud Containers — Lean SaaS)

## 1. Infrastructure Topology

All four applications (`lms-web`, `lms-api`, `lms-worker`, `marketing-web`) are packaged as lightweight **Docker containers** (multi-stage Node 22 Alpine builds) and deployed on **Managed Cloud Containers** (**Railway** or **DigitalOcean App Platform**) alongside Managed PostgreSQL, Managed Redis, Cloudflare R2, and Cloudflare DNS/WAF.

```mermaid
flowchart TB
    CF["Cloudflare (Free / Pro)\nDNS + Wildcard SSL + Basic WAF + Rate Limit"]
    CF --> WEB["Docker Container: marketing-web\nNext.js (lmsplatform.com)"]
    CF --> LMSWEB["Docker Container: lms-web\nNext.js (*.lmsplatform.com + Custom CNAMEs)"]

    WEB --> BDB[("Managed PostgreSQL\nbilling_db")]
    WEB -- "Internal Private Network\n(HMAC Signed Provisioning)" --> API

    LMSWEB --> API["Docker Container: lms-api\nNestJS REST + WebSockets"]
    API --> WRK["Docker Container: lms-worker\nBullMQ Jobs, PDFs & Daily Backups"]

    API --> LDB[("Managed PostgreSQL\nlms_db + RLS")]
    WRK --> LDB

    API --> REDIS[("Managed Redis\nCache, Exam Buffer, Queues")]
    WRK --> REDIS
    API --> R2[("Cloudflare R2 / S3\nTenant Files, Videos, Backups")]
    WRK --> R2
```

---

## 2. Environments

| Environment | Purpose | Branch | Infrastructure |
|---|---|---|---|
| **Local Dev** | Developer machines (`docker-compose.yml` for Postgres, Redis, MinIO) | `feature/*` | Local Docker containers |
| **Staging** | Pre-release QA, Stitch UI validation, PayFast/JazzCash/EasyPaisa sandbox tests | `develop` | Low-cost PaaS Staging environment (`lms_stg`, `billing_stg`) |
| **Production** | Live customer institutions & public SaaS website | `main` (tagged) | Managed Container PaaS (`lms_prod`, `billing_prod`) |

---

## 3. Wildcard Subdomains & Custom School Domains

1. **Wildcard Routing (`*.lmsplatform.com`):** Cloudflare proxies `*.lmsplatform.com` to the `lms-web` container service. Next.js `middleware.ts` reads the `Host` header, resolves the tenant slug via Redis/API, and renders tenant branding.
2. **Custom School Domains (`lms.school.edu.pk`):**
   - Institution Admin adds their domain in `/settings/branding` -> LMS displays a CNAME target (`cname.lmsplatform.com`) and verifies DNS TXT/CNAME propagation.
   - **Lean Option:** Cloudflare for SaaS (Custom Hostnames — first 100 custom hostnames **free** on Cloudflare) or PaaS custom domain API automatically provisions Let's Encrypt TLS and routes traffic to `lms-web`.

---

## 4. CI/CD Pipeline (GitHub Actions)

1. **On Pull Request:**
   - Run `eslint`, `tsc --noEmit`, Vitest unit & integration tests (with Docker Postgres + Redis service containers), and Contract Tests.
   - Build Docker images (`docker build`) to verify containerization succeeds before merge.
2. **On Merge to `develop` (Staging):**
   - Push Docker images to GHCR / PaaS registry, run `prisma migrate deploy`, deploy Staging containers, run Playwright E2E + a11y + EN/UR RTL suite.
3. **On Production Release (`main`):**
   - Run backward-compatible DB migrations (`prisma migrate deploy` using expand-and-contract pattern).
   - Rolling container deploy for `lms-api`, `lms-worker`, `lms-web`, and `marketing-web` with `/health/ready` checks.
   - Automated post-deploy smoke test (tenant login, healthcheck, provisioning endpoint ping).

---

## 5. Observability, Secrets & Backups (Lean Setup)

- **Secrets Management:** Stored in PaaS Encrypted Environment Variables (`RAILWAY_SECRETS` / DigitalOcean App Specs); rotated every 90–180 days.
- **Observability (Lean):**
  - **Errors:** **Sentry** (Free/Developer tier) across `lms-web`, `lms-api`, `lms-worker`, and `marketing-web`.
  - **Logging:** Structured JSON logs (`Pino`) written to `stdout` and viewed via PaaS built-in log explorer (with `request_id` and `tenant_id`).
  - **Uptime & Alerts:** Free/low-cost **BetterStack / UptimeRobot** monitoring `/health/ready` every 1–5 min, sending alerts to Slack/Email/Telegram.
- **Backups & Rollbacks:**
  - Managed PostgreSQL automated daily backups + `lms-worker` daily encrypted `pg_dump` to Cloudflare R2.
  - Instant rollback to previous Docker image digest in PaaS dashboard.

---

## 6. Monthly Cost Estimate (Lean SaaS Launch Baseline)

*(Assumes launch phase: 1–30 institutions, ~1,000–10,000 active users. Variable SMS/WhatsApp usage is billed pay-as-you-go / passed through in customer plans.)*

| Component | Recommended Lean Provider / Spec | Est. Monthly Cost (USD) |
|---|---|---|
| **4 Docker Containers (`lms-web`, `lms-api`, `lms-worker`, `marketing-web`)** | Railway Pro / DigitalOcean App Platform (512MB–1GB RAM each) | **$35 – $65** |
| **Managed PostgreSQL (`lms_db` + `billing_db`)** | DigitalOcean Managed Postgres / Railway Postgres (1GB–2GB RAM, automated backups) | **$20 – $40** |
| **Managed Redis** | Railway Redis / DigitalOcean Managed Redis (256MB–1GB) | **$5 – $15** |
| **DNS, Wildcard SSL, Custom Hostnames & WAF** | Cloudflare Free (100 Custom Hostnames free) or Pro ($20/mo optional) | **$0 – $20** |
| **Object Storage (Files, Videos, Challans, Backups)** | Cloudflare R2 (10 GB free, ~$0.015/GB/mo, **$0 egress**) | **$0 – $10** |
| **Transactional Email** | Resend / AWS SES (up to 3k–50k emails/mo) | **$0 – $20** |
| **Error Tracking & Uptime Monitoring** | Sentry (Free/Team) + UptimeRobot/BetterStack (Free) | **$0 – $26** |
| **Live Classes (Built-in)** | Public/self-hosted Jitsi Meet + school's own Zoom/Meet OAuth | **$0** |
| **Total Fixed Baseline** | **Full Production Two-System SaaS** | **~$60 – $140 / mo** *(up to ~$196 with optional Pro tiers)* |

> *Variable Costs (Usage-Based):* Local Pakistani SMS (~PKR 1.0–1.5/SMS) and WhatsApp Business API template messages scale directly with active paying tenants.

---

## 7. Phase 2 / When Revenue Grows (Enterprise Scaling & DevOps Upgrades)

Once recurring revenue crosses growth milestones (e.g., 50+ paying institutions or enterprise SLAs):
- **APM & Distributed Tracing:** Add OpenTelemetry + **Datadog** or **Grafana Cloud** for deep latency profiling and DB query flamegraphs.
- **On-Call Incident Management:** Add **PagerDuty** / Opsgenie escalation schedules.
- **Database Scaling:** Upgrade to High-Availability (HA) primary + standby Postgres with continuous **PITR** and a dedicated **read-replica** for analytics/PDF reporting.
- **High-Throughput Container Orchestration:** Migrate Docker workloads to AWS ECS Fargate or Kubernetes (EKS/GKE) with auto-scaling groups if container density exceeds PaaS efficiency.
- **Live Classes Upgrade:** Integrate paid **Zoom Video SDK** for embedded white-label classrooms if customers demand in-browser Zoom over OAuth/Jitsi.
