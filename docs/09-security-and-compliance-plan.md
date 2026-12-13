# 09 — Security & Compliance Plan

## 1. Security Architecture Summary

Designed for a **Lean SaaS / Startup** launch that still enforces **non-negotiable production security** for minor/student PII, guardian records, financial ledgers, and strict multi-tenant isolation—with a clear upgrade path for enterprise compliance as revenue grows.

---

## 2. Multi-Tenant Isolation (Defense-in-Depth)

1. **Layer 1 — Network & Host Routing:** Cloudflare DNS/WAF + strict `Host` header validation against `tenants.slug` and verified `tenant_domains`.
2. **Layer 2 — JWT Binding:** Every LMS access token carries `{ sub, tenantId, roles, sessionId }`. Middleware rejects any request where `jwt.tenantId !== resolvedHostTenantId`.
3. **Layer 3 — ORM Middleware:** Prisma client extension automatically scopes tenant queries.
4. **Layer 4 — PostgreSQL Row-Level Security (RLS):** Enabled and forced (`FORCE ROW LEVEL SECURITY`) on every tenant-owned table using `app.current_tenant_id` transaction-local setting. Even raw SQL bugs cannot leak data across schools.
5. **Layer 5 — Storage Isolation:** Cloudflare R2 object keys are strictly prefixed by `{tenant_id}/{module}/{entity_id}/{uuid}-{filename}`, accessed only via short-lived (5–15 min) authorized presigned URLs.

---

## 3. Authentication, Passwords & Two-System Boundary

- **Zero Password Sharing:** Marketing Website (`billing_db`) and LMS (`lms_db`) maintain **completely separate** credential stores. A customer's billing portal password never exists in the LMS, and an LMS admin password never exists in the Website DB.
- **Provisioning Onboarding:** Website calls `POST /internal/v1/tenants/provision` without any password. LMS creates the Admin user in `PENDING_SETUP` state and emails a cryptographically random 32-byte single-use `SET_PASSWORD` token (hashed with SHA-256 in `auth_tokens`, 24h TTL).
- **Password Hashing:** `Argon2id` (memory=64MB, iterations=3, parallelism=1), enforcing minimum 10-char password policy.
- **Session Security:**
  - Short-lived Access JWT (`15 min`) + Refresh Token (`7–30 days`, HTTP-only `Secure`, `SameSite=Lax`, rotated on every use with reuse-detection revoking the entire token family).
  - Active device/session table (`user_sessions`) allows users or admins to revoke stolen sessions instantly.
- **2FA & OTP:** TOTP Authenticator (`otplib`, encrypted secret via AES-256-GCM) + 8 single-use backup codes; configurable mandatory 2FA for `INSTITUTION_ADMIN`, `ACCOUNTANT`, `PRINCIPAL_DEAN`, and `SUPER_ADMIN`.
- **SSO-Ready:** Pre-built `sso_providers` schema supporting **OIDC** (Google Workspace, Microsoft Entra ID) and **SAML 2.0** per tenant.

---

## 4. Inter-System & Gateway API Security

- **Website <-> LMS Internal APIs:** Protected by:
  - Rotating `X-Service-Key` + **HMAC-SHA256** body/timestamp signature (`X-Signature`, `X-Timestamp` <= 300s skew)
  - Container private-network routing (when hosted in the same PaaS project/VPC) + mandatory `Idempotency-Key` header
- **Payment Gateway Webhooks (PayFast, JazzCash, EasyPaisa, Stripe):**
  - Verify gateway cryptographic signature/hash before touching invoice state.
  - Re-query gateway status API on high-value or ambiguous callbacks.

---

## 5. Application & Infrastructure Security (Lean Launch Baseline)

- **Cloudflare WAF (Free / Pro):** Managed DDoS protection, bot/rate-limit rules on `/login`, `/otp/request`, and `/api/v1/auth/*` (plus NestJS `@nestjs/throttler` backed by Redis).
- **Input & File Security:**
  - Strict Zod DTO validation on all inputs; HTML sanitization (`DOMPurify`) on rich-text lessons/announcements to prevent stored XSS.
  - Presigned upload constraints: strict MIME allowlist, extension check, and max file size enforcement per tenant quota.
- **Encryption:**
  - **In Transit:** TLS 1.3 enforced at Cloudflare edge and PaaS ingress (`HSTS` enabled).
  - **At Rest:** Provider-managed AES-256 disk encryption on Managed PostgreSQL, Managed Redis, and Cloudflare R2, plus **application-level AES-256-GCM field encryption** (env key) for `two_fa_secret_enc`, `sso_providers.config_enc`, `staff_profiles.bank_account_enc`, and `live_sessions.host_url_enc`.

---

## 6. Privacy, Compliance & Immutable Audit Logs

- **Data Privacy Principles (GDPR / FERPA / Pakistan PDPA-aligned):**
  - Minor/student data protection: Guardian consent flags, restricted student-to-student visibility, zero third-party ad trackers.
  - Data export & right-to-erasure workflows (soft-delete + anonymization after statutory financial retention window; fee invoices retained per audit rules).
- **Immutable Audit Logs:**
  - Append-only `audit_logs` table (PostgreSQL role revokes `UPDATE`/`DELETE` on `audit_logs` for the app user).
  - Captures all sensitive actions: logins, failed logins, role changes, grade edits, fee invoice/payment edits & waivers, student transfers, backup downloads, and Super-Admin support actions.

---

## 7. Backup, Restore & Disaster Recovery (Lean Baseline)

- **Automated DB Backups:** Managed PostgreSQL daily automated snapshots (7-day retention) **plus** a lightweight daily `lms-worker` cron running encrypted `pg_dump` uploaded to a separate Cloudflare R2 backup bucket (30-day lifecycle).
- **Recovery Targets (Lean):** RPO <= 24h (managed daily snapshot; hourly `pg_dump` cron option for <= 1h RPO), RTO <= 2 hours.
- **Per-Tenant Self-Service Export:** Institution Admins can generate a full JSON/CSV + documents ZIP export from `/settings/backups`.

---

## 8. Phase 2 / When Revenue Grows (Enterprise Security Upgrades)

The following higher-cost controls are cleanly deferred until revenue/enterprise contracts justify them:
- **mTLS & Dedicated VPC Peering:** Mutual TLS between `marketing-web` and `lms-api` across isolated private VPCs.
- **Dedicated Cloud KMS:** Envelope encryption via AWS KMS / GCP KMS with automated 90-day key rotation.
- **Malware Scanning Pipeline:** Dedicated ClamAV container worker scanning every uploaded student submission/challan image asynchronously.
- **Cloudflare Enterprise WAF & Custom Bot Management:** Advanced rulesets and geo-fencing.
- **Continuous PITR & Quarterly Automated DR Drills:** Sub-5-minute Point-in-Time Recovery clusters with cross-region read replicas and SOC 2 Type II audit readiness.
