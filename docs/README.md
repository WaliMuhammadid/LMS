# SaaS Learning Management System (LMS) — Architecture & Product Documentation

> **Phase 1 Deliverables (Documentation Only — Pre-Implementation)**  
> **Status:** Draft for Stakeholder Approval  
> **Last Updated:** 2026-12-13

## Overview

This repository houses the complete Phase 1 product, architecture, database, API, security, UX, testing, and DevOps specifications for a **multi-tenant SaaS Learning Management System (LMS)** designed for **K–12 Schools and Colleges/Universities**, paired with a **separate Marketing & Subscription Website**.

### Two-System SaaS Architecture

1. **LMS Application (`*.lmsplatform.com` + Custom Domains)** — Built **first**. Multi-tenant academic, administrative, SIS, LMS, finance, communication, and optional campus-operations platform.
2. **Marketing & Subscription Website (`lmsplatform.com`)** — Built **after** the LMS is complete. Public landing/pricing, customer signup, Pakistani & pluggable payment gateway checkout, customer billing portal, and SaaS Owner Super-Admin console.

The two systems run as separate applications with **separate databases** linked strictly via shared reference IDs (`tenant_id`, `subscription_id`) and **signed server-to-server APIs / HMAC webhooks**.

---

## Document Index

| # | Document | File | Summary |
|---|----------|------|---------|
| 1 | Product Requirements Document (PRD) | [01-prd.md](./01-prd.md) | Vision, goals, 11 personas, user stories, scope, and KPIs |
| 2 | Technical Requirements Document (TRD) | [02-trd.md](./02-trd.md) | Two-system architecture, tech stack, multi-tenancy (RLS), scalability, performance |
| 3 | Feature Specification | [03-feature-specification.md](./03-feature-specification.md) | Detailed specs & acceptance criteria for all 21 LMS modules + Website |
| 4 | Database Schema | [04-database-schema.md](./04-database-schema.md) | Full Mermaid ERDs, tables, relations, indexes, RLS for both DBs |
| 5 | API Specification | [05-api-specification.md](./05-api-specification.md) | REST endpoints, auth, errors, Provisioning API, signed webhooks |
| 6 | User Flows & RBAC Matrix | [06-user-flows-and-rbac.md](./06-user-flows-and-rbac.md) | End-to-end journeys and granular 10-role + Super Admin permissions |
| 7 | UI/UX Plan & Design System | [07-ui-ux-plan.md](./07-ui-ux-plan.md) | Sitemap, screens per role, tokens, EN/UR RTL, Stitch plan, HCI checklist |
| 8 | Notification & Messaging Design | [08-notification-and-messaging-design.md](./08-notification-and-messaging-design.md) | In-app chat/forums + Email, SMS, Push, WhatsApp pipelines & templates |
| 9 | Security & Compliance Plan | [09-security-and-compliance-plan.md](./09-security-and-compliance-plan.md) | Tenant isolation, auth/2FA/SSO, zero password sharing, audit logs, backups |
| 10 | Subscription & Billing Design | [10-subscription-and-billing-design.md](./10-subscription-and-billing-design.md) | Plans, quotas, PayFast/JazzCash/EasyPaisa/Challan + Stripe adapter, lifecycle |
| 11 | Implementation Roadmap | [11-implementation-roadmap.md](./11-implementation-roadmap.md) | Build order (LMS first, Website second), milestones, Stitch approval gates |
| 12 | Testing Strategy | [12-testing-strategy.md](./12-testing-strategy.md) | Unit, integration, contract, RLS isolation, RTL, a11y, E2E, load testing |
| 13 | Deployment & DevOps Plan | [13-deployment-and-devops-plan.md](./13-deployment-and-devops-plan.md) | Managed Node.js PaaS hosting (Railway/DO) + Managed Postgres/Redis + R2 + Cloudflare, lean cost estimate, CI/CD |
