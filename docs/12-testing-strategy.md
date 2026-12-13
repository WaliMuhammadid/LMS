# 12 — Testing Strategy

## 1. Testing Pyramid & Quality Gates

Every module must pass automated tests before moving to the next milestone:

| Layer | Tools | Scope & Ownership | Target Coverage |
|---|---|---|---|
| **Unit Tests** | Vitest / Jest | Domain logic: GPA/CGPA calculation, late assignment penalties, fee late-fee/discounts, timetable conflict detection, RBAC scope checks, `PaymentGatewayAdapter` signature parsers | >= 85% on domain services |
| **Integration Tests** | Vitest / Supertest + Testcontainers (Docker Postgres + Redis) | NestJS API endpoints + Prisma + real PostgreSQL RLS + Redis BullMQ queues | 100% of critical endpoints |
| **Contract Tests** | Pact / Zod Schema Suites | Website <-> LMS Provisioning API, Entitlement Sync, and HMAC Webhook payloads | 100% of inter-system contracts |
| **Security & Tenant Isolation** | Automated Security Suite | Cross-tenant IDOR/RLS leakage tests, expired JWT/OTP reuse, brute-force lockouts, RBAC privilege escalation checks | Zero failures tolerated |
| **E2E & Visual UI Tests** | Playwright | Critical user journeys across desktop & mobile, **English LTR + Urdu RTL**, Light + Dark mode | All 10 roles & Website checkout |
| **Accessibility (a11y)** | `@axe-core/playwright` | WCAG 2.1 AA contrast, keyboard navigation, ARIA labels on all Stitch-approved pages | Zero critical/serious violations |
| **Load & Concurrency** | k6 | 5,000 concurrent timed-exam takers (auto-save bursts), bulk attendance + notification fan-out | P95 < 250ms, 0% dropped saves |

---

## 2. Critical Test Suites

### 2.1 Multi-Tenant Isolation Verification (Non-Negotiable)
- Seed two tenants (`School A` and `School B`).
- Attempt to fetch, update, or delete `School B` student, grade, invoice, or R2 file using `School A` Admin/Teacher JWTs—verify `403` / `404` and **0 rows returned** even when querying Prisma inside `app.current_tenant_id = schoolA` without explicit `where` filters (proving PostgreSQL RLS holds).

### 2.2 SaaS Provisioning & Billing Lifecycle Suite
1. Website checkout -> Mocked PayFast/JazzCash/EasyPaisa IPN -> Provisioning API creates LMS tenant -> Onboarding email token works once -> Password stored ONLY in `lms_db` (verify `billing_db` contains no LMS user password).
2. Plan limit enforcement: hit `max_students` -> verify `403 PLAN_LIMIT_EXCEEDED`; trigger upgrade webhook -> verify creation succeeds immediately.
3. Suspension & Reactivation: expire grace period -> verify LMS blocks student/teacher logins -> approve payment -> verify instant unlock.

### 2.3 Bilingual RTL & PDF Verification
- Run Playwright viewport matrix (`1440x900` desktop, `390x844` mobile) in both `locale=en (dir=ltr)` and `locale=ur (dir=rtl)` verifying zero horizontal overflow, proper sidebar flip, and readable Urdu report card / fee challan PDFs.
