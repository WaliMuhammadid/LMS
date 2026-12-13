# 01 — Product Requirements Document (PRD)

## 1. Executive Summary & Vision

**Product Vision:**  
Build a clean, dependable, multi-tenant **Software-as-a-Service (SaaS) Learning Management & Campus Operations Platform** tailored for **K–12 schools, colleges, and universities**—engineered with the calm, task-focused usability of Canvas, Moodle, and Google Classroom, combined with full Student Information System (SIS), Fee Management, Communication, and bilingual **English + Urdu (RTL)** support.

**Commercial Model (Two-System SaaS):**  
The platform is operated as two decoupled applications:
1. **Marketing & Subscription Website:** Public storefront, plan comparison, self-serve institution signup, local Pakistani & international checkout, customer billing portal, and SaaS Owner Super-Admin console.
2. **LMS Application:** Multi-tenant SaaS application deployed on wildcard subdomains (`{school}.lmsplatform.com`) and custom domains (`lms.school.edu.pk`), automatically provisioned when a subscription activates.

---

## 2. Business & Product Goals

1. **Dual Academic Mode per Tenant:** Support both **K–12 School Mode** (classes, sections, terms, daily attendance, report cards) and **College/University Mode** (campuses, departments, degree programs, semesters, credit hours, GPA/CGPA, transcripts) out of the box.
2. **Zero-Friction SaaS Onboarding:** Move a new institution from payment confirmation on the Marketing Website to a live, branded, admin-accessible LMS tenant in **under 30 seconds**.
3. **Human-Centered Simplicity (HCI First):** Ensure teachers, parents, students, and non-technical staff can complete core workflows (marking attendance, submitting assignments, paying fees, checking grades) without training manuals.
4. **Local Payment Readiness + Global Extensibility:** Support Pakistani payment rails (**PayFast, JazzCash, EasyPaisa, Bank Challan verification**) on day one for both SaaS subscriptions and student fee collection, behind a pluggable gateway interface for **Stripe/Paddle** expansion.
5. **Strict Multi-Tenant Security & Plan Enforcement:** Guarantee zero cross-tenant data leakage while automatically enforcing subscription limits (students, teachers, storage, optional modules).
6. **Bilingual Accessibility:** Full **English (LTR)** and **Urdu (RTL)** support across UI, notifications, and PDF reports.

---

## 3. Target Market & Scale

- **Primary Market:** Private K–12 school networks, academies, intermediate/degree colleges, and universities (initially Pakistan & South Asia/MENA, expanding globally).
- **Target Scale:** 10–500+ institutions, 5,000–200,000+ active users across tenants.
- **Academic & Administrative Coverage:** Complete academic lifecycle from admission to transcript generation, plus fee collection and optional campus modules (Library, Transport, Hostel).

---

## 4. User Personas

| Persona | System | Primary Goals | Key Pain Points Today |
|---|---|---|---|
| **1. SaaS Platform Owner (Super Admin)** | Website + LMS Global | Monitor MRR/ARR, approve bank challans, provision/suspend tenants, monitor system health | Manual onboarding spreadsheets, inability to enforce seat/storage limits |
| **2. Institution Admin** | LMS | Configure branding, academic year, users, roles, timetable, CSV imports, monitor plan usage | Fragmented tools for SIS, fees, and LMS; hard-to-manage permissions |
| **3. Principal / Dean** | LMS | View institution-wide attendance, academic performance, at-risk students, staff workload | Waiting weeks for compiled Excel reports from departments |
| **4. Head of Department (HOD)** | LMS | Manage department subjects/courses, faculty workload, syllabus progress, exam moderation | No visibility into lesson coverage or teacher grading delays |
| **5. Teacher / Lecturer** | LMS | Publish lessons, run live classes, grade assignments/quizzes, take attendance, message parents | Clunky UIs, repetitive manual grading, fragmented WhatsApp/Zoom links |
| **6. Student** | LMS | View today's schedule, access lessons, submit assignments, take timed exams, check GPA/grades | Missing deadlines across multiple apps, confusing navigation |
| **7. Parent / Guardian** | LMS | Track child's attendance, fees/challans, exam results, announcements; message teachers | Unaware of absences or fee due dates until too late |
| **8. Accountant / Finance Officer** | LMS | Create fee structures, generate monthly/term invoices, verify bank slips, track defaulters | Manual receipt books, reconciliation errors with bank/wallet payments |
| **9. Librarian** *(Optional Module)* | LMS | Catalog books/ISBNs, issue/return items, manage overdue fines | Paper registers, lost inventory |
| **10. General Staff / HR / Transport / Hostel** | LMS | Manage staff attendance/leaves, transport routes, hostel allocations | Disconnected operational records |
| **11. Billing Owner (School Director)** | Website Portal | Upgrade/downgrade plan, pay SaaS invoices, track student/teacher/storage quota | Unclear renewal dates or surprise service lockouts |

---

## 5. Core User Stories

### SaaS Onboarding & Billing (Website <-> LMS)
- **US-01:** As a School Director, I can select a plan on the Marketing Website, pay via PayFast/JazzCash/EasyPaisa or upload a bank challan, and receive a "Set Your Password" email with my institution's dedicated LMS URL.
- **US-02:** As a Billing Owner, I can upgrade my plan or buy extra storage in the Customer Portal and immediately unlock additional seats/modules in the LMS without manual intervention.
- **US-03:** As the SaaS Super Admin, I can verify a manual bank transfer on the Website Admin Panel, triggering automatic tenant provisioning or renewal in the LMS.

### Institution Setup & Academics (LMS)
- **US-04:** As an Institution Admin, I can choose School (K–12) or College/University mode, set up campuses, departments, classes/programs, sections, subjects, and import students/teachers via CSV/Excel.
- **US-05:** As a Teacher, I can organize a course into modules with videos, PDFs, links, assignments, and timed quizzes, and launch a Zoom/Meet/Jitsi live class with automatic attendance/recording links.
- **US-06:** As a Teacher, I can create an assignment with a due date, late penalty policy, and rubric, grade submissions with inline feedback, and allow resubmissions.
- **US-07:** As a Student, I can take a timed online exam with auto-saved answers, submit assignments, and view my GPA/CGPA or term report card as a downloadable PDF.

### Operations, Fees & Communication (LMS)
- **US-08:** As a Parent, I receive instant SMS/WhatsApp/Push/Email alerts when my child is marked absent or a fee invoice is generated, and I can pay online or upload a bank receipt.
- **US-09:** As an Accountant, I can generate bulk fee invoices per class/program, reconcile PayFast/JazzCash/EasyPaisa payments automatically, verify uploaded bank challans, and export defaulter reports to Excel/PDF.
- **US-10:** As a Principal/HOD, I can view an At-Risk Student dashboard flagging learners with low attendance (<75%) or declining scores.
- **US-11:** As any user, I can switch the entire interface between **English (LTR)** and **Urdu (RTL)** and toggle **Light/Dark** theme.

---

## 6. Product Scope

### In-Scope: System 1 — LMS Application (Build First)
1. Multi-tenancy (branding, subdomain/custom domain, settings, academic year, K–12/College modes)
2. 10-Role RBAC + custom permission overrides
3. Auth (Email/Phone login, OTP, 2FA, password reset, session management, SSO-ready OIDC/SAML)
4. Student Information System (admissions, enrollment, profiles, docs, guardians, promotion/transfer, ID cards)
5. Academic Structure (campuses, departments, programs, classes, sections, subjects, terms, timetable, calendar)
6. Courses & Content (modules, lessons, video, files, links, resources)
7. Assignments (text/file submission, deadlines, late policies, grading, feedback, resubmission)
8. Quizzes & Exams (question bank, MCQ/short/long, auto-grading, timed mode, results)
9. Gradebook & Results (marks, configurable grading scales, GPA/CGPA, report cards, transcripts, PDF export)
10. Attendance (daily & subject-wise, leave requests, reports, parent alerts)
11. Communication (announcements, DMs, group chats, forums, parent-teacher messaging, Email/SMS/Push/WhatsApp)
12. Fee Management (structures, invoices, online gateways, challan upload/verification, receipts, dues, reports)
13. **Optional Modules (Feature-Flagged by Plan):** Library, Transport, Hostel
14. Events, Holidays & Meetings (calendar + reminders)
15. Online Classes (Zoom, Google Meet, Jitsi fallback + recordings)
16. Staff & HR (profiles, workload, leave management, payroll basics)
17. Role-Based Dashboards & Analytics (performance, attendance, at-risk detection)
18. Reports & Exports (PDF/Excel across all major modules + CSV/Excel bulk import/export)
19. Settings, Audit Logs, Activity History & Tenant Backup/Restore
20. Bilingual English + Urdu (full RTL) & optional Dark Mode

### In-Scope: System 2 — Marketing & Subscription Website (Build After LMS)
1. Public marketing pages (Home, Features, Pricing, FAQ, Contact/Demo)
2. Self-serve signup & checkout (PayFast, JazzCash, EasyPaisa, Bank Challan, pluggable Stripe/Paddle)
3. Customer Billing Portal (plan, usage synced from LMS, invoices, upgrade/downgrade, cancel/reactivate)
4. SaaS Super-Admin Panel (tenants, plans/limits, revenue analytics, challan approvals, suspend/activate, provisioning logs)

### Out-of-Scope (Phase 1 / Initial Release)
- Native iOS/Android mobile apps (responsive PWA covers mobile access in v1; API is mobile-ready for v2)
- Full double-entry general ledger accounting (Fee Management & Staff Payroll basics are included; full tax/GL accounting integrates via export)
- AI proctoring with webcam biometric lock (basic tab-switch detection & timed randomization are included in v1)

---

## 7. Success Metrics (KPIs)

| Category | Metric | Target |
|---|---|---|
| **Onboarding** | Time from Website payment confirmation to LMS admin email sent | < 30 seconds (automated gateways) |
| **Performance** | P95 API response time (standard CRUD) | < 250 ms |
| **Performance** | Initial page load (LCP on 4G mobile) | < 2.5 seconds |
| **Reliability** | Platform availability (SLA) | **99.5% uptime** *(Lean launch phase; 99.9% in Phase 2 / Growth)* |
| **Usability** | Teacher task completion (take attendance for 40 students) | < 45 seconds, zero errors |
| **Accessibility** | WCAG 2.1 Level AA compliance across all core screens | 100% pass on automated + keyboard audit |
| **Security** | Cross-tenant data isolation incidents | 0 (enforced at DB RLS + API middleware) |
| **Adoption** | Weekly Active Users (WAU) across Teachers & Students post-rollout | >= 75% of provisioned seats |
