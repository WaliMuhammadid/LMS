# 11 — Implementation Roadmap

## 1. Strategic Build Order

Per project rules:
1. **Build System 1 (LMS Application) FIRST** — including its internal SaaS Provisioning & Lifecycle APIs, multi-tenant RLS, all 21 core/optional modules, and bilingual EN/UR RTL UI.
2. **Build System 2 (Marketing & Subscription Website) SECOND** — once the LMS is complete and verified, build the public landing/pricing site, checkout, customer billing portal, and SaaS Super-Admin console, wiring directly into the LMS Provisioning APIs.
3. **Mandatory Stitch UI Approval Gate:** Before coding the UI of **each milestone/module**, generate the corresponding screens in **Stitch MCP**, present them to the user for approval, and incorporate any requested edits.

---

## 2. Milestone Breakdown — System 1: LMS Application

### Milestone 1: Foundation, Multi-Tenancy, Auth & Provisioning API
- **Backend:** Monorepo setup (`apps/lms-api`, `apps/lms-worker`, `apps/lms-web`, `packages/shared`), Prisma + PostgreSQL RLS middleware, Tenant Resolver (`slug` + custom domains), Internal Provisioning & Lifecycle APIs (`/internal/v1/tenants/*` with HMAC auth), Auth (Email/Phone login, Argon2id, OTP, Set-Password onboarding, Reset, 2FA TOTP, Sessions, OIDC/SAML scaffolding), 10-Role RBAC + Audit Log interceptor, Cloudflare R2 presigned upload service, `en`/`ur` i18n setup.
- **Stitch Gate 1:** Design System + Auth screens (Login, OTP, Set Password, 2FA) + AppShell (LTR & Urdu RTL, Light & Dark).
- **Frontend:** AppShell, Auth flows, Settings -> Branding/Academic Year/Roles/Audit Logs.

### Milestone 2: Academic Structure, SIS & Bulk Imports
- **Backend:** Campuses, Departments, Programs, Classes, Sections, Subjects, Terms, Timetable Builder (conflict detection), Admissions, Students, Guardians, Enrollments, Promotion/Transfer, ID Card PDF, CSV/Excel Bulk Import/Export.
- **Stitch Gate 2:** Admin & Principal Dashboards, Academic Structure & Timetable Grid, SIS Directory, Admission Form, Student Profile.
- **Frontend:** Implement SIS & Academic Structure UIs + Seed data for K–12 School & College demo tenants.

### Milestone 3: Courses, Content, Assignments, Quizzes & Online Classes
- **Backend:** Course Offerings, Modules, Lessons (Text/Video/File/Link), Progress tracking, Assignments (late policy, rubric, grading, resubmission), Question Bank, Timed Quizzes (Redis auto-save + auto/manual grading), Live Sessions (Zoom, Google Meet, Jitsi + recordings).
- **Stitch Gate 3:** Teacher & Student Dashboards, Course Workspace, Assignment Grader, Timed Quiz Runner, Live Class Hub.
- **Frontend:** Implement LMS learning & assessment UIs.

### Milestone 4: Gradebook, Results, Attendance & Calendar
- **Backend:** Configurable Grading Scales, Gradebook weights, GPA/CGPA engine, Term Report Cards & Transcripts (EN/UR PDF via BullMQ), Daily & Subject-wise Attendance, Student Leave Requests, Events/Holidays/Meetings Calendar + RSVP.
- **Stitch Gate 4:** Gradebook Grid, Report Card Preview, One-Tap Attendance Sheet, Calendar View.
- **Frontend:** Implement Gradebook, Attendance & Calendar UIs.

### Milestone 5: Communication, Multi-Channel Notifications & Fee Management
- **Backend:** Announcements, DMs, Parent-Teacher Chat, Group Chats, Course Forums (Socket.io + Redis), BullMQ Notification Workers (Email/Resend, SMS/Twilio+PK, Push/FCM, WhatsApp), Fee Structures, Bulk Invoicing, Challan PDF, `PaymentGatewayAdapter` (PayFast, JazzCash, EasyPaisa, Bank Challan upload/verify, Cash), Receipts & Defaulter Reports.
- **Stitch Gate 5:** Messaging/Inbox, Announcements, Accountant & Parent Dashboards, Fee Invoice/Challan Verification, Online Fee Checkout.
- **Frontend:** Implement Communication & Fee Management UIs.

### Milestone 6: Staff/HR, Analytics, Reports, Backups & Optional Modules
- **Backend:** Staff Profiles, Workload, Staff Leaves, Payroll Basics + Payslip PDF, At-Risk Student Analytics, Unified PDF/Excel Report Hub, Tenant Backup/Restore export, **Optional Plan-Gated Modules** (`Library`, `Transport`, `Hostel`), Daily Usage Webhook to Website.
- **Stitch Gate 6:** HR/Payroll, Analytics & At-Risk Dashboard, Reports Hub, Library/Transport/Hostel screens.
- **Frontend:** Implement HR, Analytics, Reports, Backups & Optional Modules UIs.

---

## 3. Milestone Breakdown — System 2: Marketing & Subscription Website

### Milestone 7: Website Core, Checkout & Provisioning Integration
- **Backend (`billing_db`):** Plans, Customers, Subscriptions, SaaS Invoices, SaaS Payments (`PayFast`, `JazzCash`, `EasyPaisa`, `Bank Challan`, pluggable `Stripe`), Signed Webhook handler, Provisioning client + retry queue.
- **Stitch Gate 7:** Public Landing Page, Pricing Table, Signup & Checkout Flow, Checkout Status.
- **Frontend:** `apps/marketing-web` public site + signup/checkout.

### Milestone 8: Customer Billing Portal & SaaS Super-Admin Console
- **Backend:** Portal endpoints (usage snapshots, upgrade/downgrade, cancel/reactivate, challan upload), Super-Admin APIs (MRR/ARR analytics, manual challan approval, suspend/reactivate, plan editor, provisioning log retries).
- **Stitch Gate 8:** Customer Billing Portal + SaaS Super-Admin Dashboard & Challan Verification Queue.
- **Frontend:** Complete Portal & Super-Admin UI + full End-to-End Integration Testing between Website and LMS.
