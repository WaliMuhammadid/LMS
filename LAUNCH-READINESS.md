# Launch Readiness & Local Setup Guide

This guide explains how to run the entire SaaS LMS platform locally on Windows without containerization, what must be completed before onboarding real schools/colleges, and every place in the codebase that currently uses sandbox or placeholder values.

---

## 1. Running the Full System Locally on Windows

The platform consists of two separate databases and five Node.js applications:
- **LMS Database (`lms_db`)** — used by `@lms/api` (port `4000`), `@lms/worker` (background jobs), and `@lms/web` (port `3000`).
- **Billing & Marketing Database (`billing_db`)** — used by `@lms/billing-api` (port `4002`) and `@lms/marketing-web` (port `3003`).

### Step 1: Install Prerequisites on Windows
1. **Node.js 22+ & npm 10+**: Download and install the LTS Windows installer from [nodejs.org](https://nodejs.org/). Verify in PowerShell:
   ```powershell
   node -v
   npm -v
   ```
2. **PostgreSQL 16+**: Download and install PostgreSQL for Windows from [postgresql.org/download/windows](https://www.postgresql.org/download/windows/). Remember the `postgres` superuser password you set during installation, and ensure the PostgreSQL service is running on port `5432`.
3. **Redis**: Install **Memurai** (Redis-compatible native Windows service, [memurai.com](https://www.memurai.com/)) or Redis via WSL2, and ensure it is listening on `localhost:6379`.

### Step 2: Create the Two Databases (`lms_db` and `billing_db`)
Open **pgAdmin** or **SQL Shell (psql)** as the `postgres` user and run:

```sql
CREATE USER lms_user WITH PASSWORD 'lms_pass';
CREATE DATABASE lms_db OWNER lms_user;
CREATE DATABASE billing_db OWNER lms_user;
GRANT ALL PRIVILEGES ON DATABASE lms_db TO lms_user;
GRANT ALL PRIVILEGES ON DATABASE billing_db TO lms_user;
```

> Note: Keep `lms_db` and `billing_db` completely separate. There are no shared tables or foreign keys between them; they communicate only via signed server-to-server APIs and webhooks.

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env` in the repository root (and/or set the variables in your shell or app-level `.env` files — never commit `.env` to git):

```powershell
Copy-Item .env.example .env
```

Below is every required environment variable with safe local placeholders:

| Variable | Placeholder / Example Value | Used By | Purpose |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development` | All apps | Runtime mode (`seed` refuses to run if `production`) |
| `DATABASE_URL` | `postgresql://lms_user:lms_pass@localhost:5432/lms_db?schema=public` | `lms-api`, `lms-worker` | LMS database connection |
| `DATABASE_ADMIN_URL` | `postgresql://postgres:postgres_admin@localhost:5432/lms_db?schema=public` | `lms-api` | Migrations / admin tasks |
| `BILLING_DATABASE_URL` | `postgresql://lms_user:lms_pass@localhost:5432/billing_db?schema=public` | `billing-api` | Billing & marketing database connection |
| `REDIS_URL` | `redis://localhost:6379` | `lms-api`, `lms-worker` | Queues (BullMQ), Socket.io, rate limits |
| `JWT_ACCESS_SECRET` | `change-me-access-secret-32-chars-min` | `lms-api` | Signs LMS user access tokens |
| `JWT_REFRESH_SECRET` | `change-me-refresh-secret-32-chars-min` | `lms-api` | Signs LMS user refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | `lms-api` | Access token lifetime |
| `JWT_REFRESH_EXPIRES_IN` | `7d` | `lms-api` | Refresh token lifetime |
| `FIELD_ENCRYPTION_KEY` | `0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef` | `lms-api` | 64-hex-char AES-256-GCM key for bank/backup encryption |
| `BILLING_AUTH_SECRET` | `change-me-billing-auth-secret-32-chars-min` | `billing-api` | Signs Customer Portal & Super-Admin tokens |
| `BILLING_GATEWAY_WEBHOOK_SECRET` | `change-me-gateway-webhook-secret` | `billing-api` | Verifies payment gateway webhooks |
| `INTERNAL_SERVICE_KEY` | `dev-service-key-lms-provisioning` | `lms-api`, `billing-api` | Authenticates internal provisioning calls |
| `INTERNAL_HMAC_SECRET` | `dev-hmac-secret-lms-website-shared` | `lms-api`, `billing-api` | Shared HMAC secret between LMS and Billing API |
| `LMS_INTERNAL_API_URL` | `http://localhost:4000` | `billing-api` | URL Billing API uses to call LMS provisioning/lifecycle APIs |
| `WEBSITE_WEBHOOK_URL` | `http://localhost:4002/api/v1/webhooks/lms-usage` | `lms-api`, `lms-worker` | URL LMS uses to send daily usage reports to Billing API |
| `S3_ENDPOINT` | `http://localhost:9000` | `lms-api` | S3-compatible endpoint (Cloudflare R2 or local MinIO) |
| `S3_REGION` | `auto` | `lms-api` | Storage region |
| `S3_ACCESS_KEY_ID` | `minioadmin` | `lms-api` | Storage access key |
| `S3_SECRET_ACCESS_KEY` | `minioadmin` | `lms-api` | Storage secret key |
| `S3_BUCKET` | `lms-uploads` | `lms-api` | Storage bucket name |
| `EMAIL_PROVIDER` | `console` | `lms-api`, `lms-worker` | `console` locally; real SMTP/SES/Resend in production |
| `EMAIL_FROM` | `noreply@lmsplatform.local` | `lms-api`, `lms-worker` | Sender address for transactional emails |
| `LMS_BASE_DOMAIN` | `localhost:3000` | `lms-api`, `lms-web` | Base domain for tenant subdomains |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | `lms-web` | Browser URL for LMS API |
| `NEXT_PUBLIC_BILLING_API_URL` | `http://localhost:4002` | `marketing-web` | Browser URL for Billing API |
| `NEXT_PUBLIC_APP_ENV` | `development` | `marketing-web` | Shows "Sandbox Mode" badge when not `production` |
| `PORT` | `4000` | `lms-api` | Port for LMS API |
| `BILLING_API_PORT` | `4002` | `billing-api` | Port for Billing API |
| `SEED_SUPERADMIN_EMAIL` | `owner@example.edu.pk` | `billing-api` seed | Initial Super-Admin email (dev seed only) |
| `SEED_SUPERADMIN_PASSWORD` | `change-me-one-time-setup-password` | `billing-api` seed | One-time setup password, min 12 chars (dev seed only) |

### Step 4: Install Dependencies, Run Migrations, and Seed
From the repository root (`c:\Users\walim\Downloads\LMS`):

1. **Install packages** (also runs `postinstall` to generate the Billing Prisma client):
   ```powershell
   npm install
   ```
2. **Generate LMS Prisma client, run migrations, and seed `lms_db`**:
   ```powershell
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
3. **Push schema / migrate and seed `billing_db`**:
   Make sure `BILLING_DATABASE_URL`, `SEED_SUPERADMIN_EMAIL`, and `SEED_SUPERADMIN_PASSWORD` are set in your environment, then run:
   ```powershell
   npx prisma db push --schema=apps/billing-api/prisma/schema.prisma
   npm run prisma:seed --workspace=@lms/billing-api
   ```
   > Both seed scripts refuse to run if `NODE_ENV=production`.
   > On your very first login at `http://localhost:3003/admin/login`, you will be forced to replace the one-time setup password and enroll an authenticator app (2FA) before accessing the Super-Admin console.

### Step 5: Start All Applications
Open 5 separate PowerShell terminals in the repository root and start each service:

1. **LMS API (`http://localhost:4000`)**:
   ```powershell
   npm run dev:api
   ```
2. **LMS Background Worker**:
   ```powershell
   npm run dev:worker
   ```
3. **LMS Web App (`http://localhost:3000`)**:
   ```powershell
   npm run dev:web
   ```
4. **Billing API (`http://localhost:4002`)**:
   ```powershell
   npm run dev --workspace=@lms/billing-api
   ```
5. **Marketing, Customer Portal & Super-Admin Web (`http://localhost:3003`)**:
   ```powershell
   npm run dev --workspace=@lms/marketing-web
   ```

---

## 2. Pre-Launch Checklist (Before Onboarding Real Customers)

Do not onboard paying schools or real student data until every item below is completed and verified:

- [ ] **Real Database Test of Tenant Isolation (RLS)**: Run an automated integration test against a live PostgreSQL instance (not mocks) proving that a user authenticated in School A cannot read or modify School B's records even if a query omits an explicit `tenant_id` filter.
- [ ] **Real Payment Gateway Merchant Integration**: Obtain live merchant accounts, API keys, and webhook signing secrets for **PayFast**, **JazzCash**, and **EasyPaisa**. Test end-to-end live-sandbox transactions, signature verification, and idempotent webhook retries.
- [ ] **Real Email, SMS, and WhatsApp Providers**: Connect production accounts (e.g., Postmark/SES/Resend for email, a local Pakistani SMS aggregator for OTPs/absence alerts, and Meta WhatsApp Business API) and verify delivery, bounce handling, and quota enforcement.
- [ ] **Hosting, TLS & Wildcard Subdomain DNS**: Deploy all 5 apps on managed cloud servers/containers with HTTPS/TLS, configure your primary domain for the marketing/billing site (e.g., `ilmcloud.pk`), and configure wildcard DNS (`*.app.ilmcloud.pk`) for institution portals.
- [ ] **Production Secrets Management**: Generate fresh, cryptographically random secrets for `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `FIELD_ENCRYPTION_KEY` (32-byte hex), `BILLING_AUTH_SECRET`, `BILLING_GATEWAY_WEBHOOK_SECRET`, `INTERNAL_SERVICE_KEY`, and `INTERNAL_HMAC_SECRET`. Store them in your hosting provider's secret manager.
- [ ] **Automated Backups & Restore Drills**: Enable daily automated encrypted backups for both `lms_db` and `billing_db` plus object storage, and perform at least one full test restore to verify recovery time.
- [ ] **Monitoring, Error Tracking & Alerts**: Connect error tracking (e.g., Sentry) across all APIs and frontends, set up uptime checks on `/health` endpoints, and configure alerts for failed BullMQ jobs, failed provisioning retries, and high error rates.
- [ ] **Security Review**: Audit CORS origins, rate limits, helmet/CSP headers, file upload size/type checks, and Super-Admin 2FA/audit-log integrity; run a dependency vulnerability scan (`npm audit`).
- [ ] **Legal Pages Review**: Have a lawyer review and finalize the **Privacy Policy**, **Terms of Service**, and **Refund & Cancellation Policy** (currently marked as drafts in `apps/marketing-web`).
- [ ] **Pricing & Bank Account Details**: Review all plan prices, student/teacher/storage limits in `billing_db`, and replace the sample bank details (`BANK_CHALLAN_DETAILS`) with your real company bank account and IBAN.
- [ ] **Pilot Plan**: Onboard 1–3 trusted pilot schools first (e.g., for 2–4 weeks), verify admissions, attendance parent alerts, fee challans/receipts, gradebooks, and daily backups under real usage before opening public signups.

---

## 3. Places Using Sandbox or Placeholder Values

Review and replace every item below before going live:

1. **Payment Gateway Adapters (`apps/lms-api` & `apps/billing-api`)**:
   - Fee payment adapters (PayFast, JazzCash, EasyPaisa) in `apps/lms-api` use sandbox endpoints and placeholder merchant credentials.
   - Website checkout in `apps/billing-api` (`BILLING_GATEWAY_WEBHOOK_SECRET`) simulates gateway confirmation in sandbox mode.
2. **Notification & Messaging Providers (`apps/lms-api` & `apps/lms-worker`)**:
   - Email (`EMAIL_PROVIDER="console"`), SMS, WhatsApp, and Push notification adapters log to console / use stub credentials instead of live third-party APIs.
3. **Object Storage (`apps/lms-api`)**:
   - `.env.example` uses local MinIO placeholders (`http://localhost:9000`, `minioadmin`); production requires Cloudflare R2 or AWS S3 credentials.
4. **Bank Challan Details (`apps/billing-api/prisma/seed.ts`)**:
   - The `BANK_CHALLAN_DETAILS` platform setting seeds a sample Meezan Bank IBAN and title (`IlmCloud Technologies (Pvt) Ltd`). Update this in `billing_db` before accepting real bank transfers.
5. **Sample Seed Tenants (`apps/lms-api/prisma/seed.ts`)**:
   - Seeds demo institutions (`Crescent Grammar School` and `Horizon College`) for local testing only. Never run `seed.ts` in production (enforced by the `NODE_ENV === 'production'` guard).
6. **Legal Draft Pages (`apps/marketing-web`)**:
   - `/privacy`, `/terms`, and `/refund-policy` are plain-language drafts marked for legal review before launch.
7. **Development Fallback Secrets in Code**:
   - Local fallback strings (such as `dev-billing-portal-auth-secret-32b` in `apps/billing-api/src/portal-admin.service.ts` and similar dev fallbacks) are for local testing only and must be overridden via environment variables in production.
8. **Environment Badge (`apps/marketing-web`)**:
   - The "Sandbox Mode" badge renders whenever `NEXT_PUBLIC_APP_ENV` is not set to `production`. Set `NEXT_PUBLIC_APP_ENV="production"` in live builds.
