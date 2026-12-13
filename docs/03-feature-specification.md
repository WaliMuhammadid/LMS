# 03 — Feature Specification

> **Legend:**  
> - **[CORE]** Required in base LMS across all plans (unless module toggle disabled by Institution Admin).  
> - **[OPTIONAL / PLAN-GATED]** Optional module clearly marked and feature-flagged by subscription plan (`Library`, `Transport`, `Hostel`).  
> - **[WEBSITE]** Part of System 2 (Marketing & Subscription Website).

---

## Part A: LMS Application Modules (System 1 — Build First)

### Module 1: Multi-Tenancy & Institution Configuration `[CORE]`
- **Capabilities:**
  - Tenant resolution via wildcard subdomain (`{slug}.lmsplatform.com`) and verified custom CNAME domain (`lms.school.edu.pk`).
  - Per-tenant branding: logo (light/dark), favicon, primary brand color (within accessible contrast guardrails), institution name, address, contact info, PDF report header/footer stamp.
  - **Academic Mode Toggle:** `K12_SCHOOL` (Classes, Sections, Terms) or `COLLEGE_UNIVERSITY` (Departments, Programs, Semesters, Credit Hours, CGPA) or `HYBRID`.
  - Active Academic Year management (create, activate, close/archive year), timezone, currency (PKR default, configurable), default language (`en` / `ur`).
  - Plan entitlement enforcement banner (seat count, storage meter, active plan status).
- **Acceptance Criteria:**
  - Accessing `school-a.lmsplatform.com` displays School A's logo, color, and isolated data; unauthenticated API calls cannot query School B records under any circumstance.
  - Suspended tenants display a clear non-technical suspension notice with a link to the Website Billing Portal.

### Module 2: Roles & Access Control (10 Roles) `[CORE]`
- **System Roles:**
  1. `SUPER_ADMIN` (Platform-level oversight/support via audited access)
  2. `INSTITUTION_ADMIN` (Full tenant control)
  3. `PRINCIPAL_DEAN` (Academic & operational oversight, approvals, analytics)
  4. `HOD` (Department-scoped courses, faculty workload, grades moderation)
  5. `TEACHER` (Assigned courses, content, assignments, quizzes, attendance, grading, parent messaging)
  6. `STUDENT` (Enrolled courses, submissions, exams, attendance, grades, fee view)
  7. `PARENT_GUARDIAN` (Linked children's attendance, grades, assignments, fees, teacher chat)
  8. `ACCOUNTANT` (Fee structures, invoices, payments, challan verification, financial reports, payroll)
  9. `LIBRARIAN` (Library catalog, circulation, fines — active when Library module enabled)
  10. `STAFF` (General non-teaching staff, HR/leave self-service, transport/hostel operations if assigned)
- **Capabilities:** Custom role cloning/permission overrides per tenant; scope restrictions (e.g., HOD restricted to own department; Teacher restricted to assigned class/subject sections).
- **Acceptance Criteria:**
  - Updating a role permission invalidates cached permissions in Redis within 5 seconds.
  - Unauthorized routes return `403` and hide restricted navigation items in UI.

### Module 3: Authentication, Security & Sessions `[CORE]`
- **Capabilities:**
  - Login via **Email** or **Phone Number** + password (Argon2id hashed).
  - **OTP Login / Verification:** SMS or Email 6-digit OTP with cooldown and attempt lockout.
  - **First-Time Onboarding:** Secure single-use `set-password` token emailed when tenant or user is provisioned.
  - **Password Reset:** Time-limited (15 min) signed reset link/OTP.
  - **2FA (Two-Factor Authentication):** TOTP Authenticator app (QR + backup codes) or Email/SMS OTP; configurable as optional or mandatory per role (e.g., mandatory for Admin/Accountant).
  - **Session Management:** View active devices (IP, browser, last active), revoke individual or all sessions.
  - **SSO-Ready:** Tenant-level OIDC (Google Workspace, Microsoft Entra ID) and SAML 2.0 configuration schema & callback endpoints.
- **Acceptance Criteria:**
  - 5 failed login attempts lock the account/IP for 15 minutes and log a security audit event.
  - Password reset and onboarding tokens expire immediately after single use.

### Module 4: Student Information System (SIS) `[CORE]`
- **Capabilities:**
  - **Admissions:** Inquiry/application form, document checklist, admission status (`APPLIED`, `UNDER_REVIEW`, `ADMITTED`, `REJECTED`), auto-generation of student admission/roll number.
  - **Enrollment:** Assign to Campus, Academic Year, Program/Class, Section, and Courses (or credit-hour course registration in College mode).
  - **Student Profiles:** Personal details, medical notes, emergency contacts, photo, uploaded documents (birth certificate, B-Form/CNIC, previous transcripts) stored in R2.
  - **Guardians:** Link multiple parents/guardians (`FATHER`, `MOTHER`, `GUARDIAN`), primary billing/alert contact flag, one parent linked to multiple siblings.
  - **Promotion & Transfer:** Bulk end-of-year class promotion, section transfer, alumni/withdrawal/TC (Transfer Certificate) generation.
  - **ID Cards:** Auto-generated printable PDF student/staff ID cards with QR/barcode.
- **Acceptance Criteria:**
  - Creating an admission/student checks `max_students` plan quota before activating; if exceeded, prompts Institution Admin to upgrade.
  - Parent account linked to 2 siblings can switch child context from a single header selector.

### Module 5: Academic Structure & Timetable `[CORE]`
- **Capabilities:**
  - Hierarchy: **Tenant -> Campuses -> Departments -> Programs (College) / Classes (K–12) -> Sections -> Subjects / Courses -> Academic Terms / Semesters**.
  - **Timetable Builder:** Weekly period grid per section/room/teacher with automatic **conflict detection** (double-booked teacher or classroom).
  - **Academic Calendar:** Term start/end dates, exam windows, holidays.
- **Acceptance Criteria:**
  - System prevents saving a timetable slot if the assigned teacher or room is already scheduled at that day/time.

### Module 6: Courses & Learning Content `[CORE]`
- **Capabilities:**
  - Course workspace per subject-section (or college course offering) with syllabus overview.
  - Hierarchical **Modules -> Lessons** with drag-and-drop ordering and publish/draft toggle.
  - Content types: Rich text lessons (LTR/RTL), uploaded video (R2 signed streaming), external video embeds (YouTube/Vimeo), PDFs/slides/docs, external links, downloadable resource packs.
  - Student lesson completion tracking & progress bar.
- **Acceptance Criteria:**
  - Draft modules/lessons are invisible to students/parents until published.
  - File uploads respect tenant `max_storage_bytes` quota and MIME/size validation.

### Module 7: Assignments `[CORE]`
- **Capabilities:**
  - Create assignment with title, instructions, attachments, max points, due date, cut-off date, **late submission policy** (`NO_LATE`, `PENALTY_PERCENT_PER_DAY`, `ALLOW_WITH_TAG`).
  - Submission types: File upload (PDF/DOCX/ZIP/images), inline rich text, or both.
  - Grading interface: Side-by-side submission viewer, score entry, optional rubric criteria, written/file feedback, status (`SUBMITTED`, `LATE`, `GRADED`, `RESUBMIT_REQUESTED`).
  - Resubmission workflow with full attempt history.
- **Acceptance Criteria:**
  - Submissions after cut-off date are blocked cleanly with a clear timestamp message.
  - Releasing grades triggers a notification to student & parent and updates Gradebook.

### Module 8: Quizzes & Exams `[CORE]`
- **Capabilities:**
  - **Question Bank:** Tagged by subject, topic, difficulty (`EASY`, `MEDIUM`, `HARD`), and type (`MCQ_SINGLE`, `MCQ_MULTI`, `TRUE_FALSE`, `SHORT_ANSWER`, `LONG_ESSAY`).
  - **Exam Configuration:** Duration timer, availability window, shuffle questions/options, attempts limit, pass mark, negative marking (optional), tab-switch warning counter.
  - **Auto-Grading & Manual Review:** Objective questions auto-grade instantly on submit; subjective answers enter teacher grading queue.
  - **Resilience:** Answers auto-save every 10 seconds to Redis/API; page refresh resumes active timer without losing progress.
- **Acceptance Criteria:**
  - When the exam countdown hits `00:00`, the exam auto-submits server-side.
  - Results remain hidden if "Publish Results Manually" is enabled by the teacher.

### Module 9: Gradebook & Results `[CORE]`
- **Capabilities:**
  - Unified Gradebook grid per course combining Assignments, Quizzes, Exams, and Attendance/Class Participation weights.
  - **Configurable Grading Scales:** Percentage -> Letter Grade -> Grade Points (e.g., 4.0 GPA scale, Pakistani Matric/FSc percentages, O/A-Level grades).
  - **Calculations:** Term GPA, Cumulative CGPA (weighted by credit hours in College mode), class rank (optional toggle), pass/fail rules.
  - **Outputs:** Official **Report Cards (K–12)** and **Academic Transcripts (College)** with school branding, Principal/Controller signatures, QR verification code, and **PDF export** (EN/UR).
- **Acceptance Criteria:**
  - Changing a grading scale rule recalculates previewed letter grades accurately before publishing official results.

### Module 10: Attendance & Leave Management `[CORE]`
- **Capabilities:**
  - **Daily Attendance** (K–12 homeroom) and **Subject/Period-wise Attendance** (College/high school).
  - Statuses: `PRESENT`, `ABSENT`, `LATE`, `EXCUSED`, `HALF_DAY`.
  - Bulk "Mark All Present" + one-click toggles (Fitts's law large targets) + mobile-friendly roster.
  - Student/Parent Leave Requests with reason, attachment, and Teacher/Admin approval workflow.
  - Automatic **Parent Alert** (SMS/WhatsApp/Push/Email) when marked `ABSENT`.
  - Attendance percentage reports (flagging <75% or custom threshold).
- **Acceptance Criteria:**
  - Marking a class of 40 students takes <= 3 clicks for bulk present + exceptions and dispatches absence alerts asynchronously via BullMQ.

### Module 11: Communication & Notifications `[CORE]`
- **Capabilities:**
  - **Announcements:** Targeted by campus, role, class, section, or entire institution; pinned & scheduled.
  - **Direct Messaging & Parent-Teacher Messaging:** 1-to-1 threads with policy controls (e.g., quiet hours, teacher availability).
  - **Group Chats:** Class/course or department channels (moderated by teacher/admin).
  - **Discussion Forums:** Course Q&A threads with pinned answers and teacher endorsements.
  - **Multi-Channel Delivery:** In-app real-time (WebSocket), Email, SMS, Push (FCM), and WhatsApp Business API (detailed in Doc 08).
- **Acceptance Criteria:**
  - Students cannot DM other students unless explicitly permitted by tenant policy.

### Module 12: Fee Management & Payments `[CORE]`
- **Capabilities:**
  - **Fee Structures:** Tuition, Admission, Lab, Exam, Library/Transport/Hostel add-ons, scholarships/discounts, sibling waivers, recurring schedules (monthly/term/semester).
  - **Invoicing:** Bulk invoice generation per class/program/student, due dates, automatic late-fee rules.
  - **Payment Channels:**
    - Online via **PayFast**, **JazzCash**, **EasyPaisa** (and pluggable **Stripe/Paddle**).
    - **Bank Transfer / Challan Upload:** Generate printable 3-part bank challan PDF; parent/student uploads payment slip image/reference; Accountant verifies (`APPROVED` / `REJECTED` with reason).
    - Cash / POS counter receipt entry by Accountant.
  - **Receipts & Reports:** Numbered PDF receipts, defaulter aging report, daily collection ledger, Excel/PDF export.
- **Acceptance Criteria:**
  - Gateway webhooks verify HMAC signatures and idempotency keys so duplicate callbacks never double-credit an invoice.

### Module 13: Optional Campus Modules `[OPTIONAL / PLAN-GATED]`
*(Each module is enabled/disabled via Tenant Subscription Plan Entitlements AND Institution Admin Settings.)*

1. **Library `[OPTIONAL]`:**
   - Book/journal catalog (ISBN, author, category, shelf, copies/barcodes), search, issue/return to students/staff, configurable borrow limits & overdue fine calculation, overdue reminders.
2. **Transport `[OPTIONAL]`:**
   - Vehicles (bus/van registration, capacity, GPS/tracker link field), driver/attendant contacts, routes & ordered stops with pickup/drop times, student route assignments, transport fee link, delay/route alerts to parents.
3. **Hostel `[OPTIONAL]`:**
   - Hostel buildings/wings, rooms & bed capacity, room allocations to students, mess/hostel fee link, gate pass / night-out leave log.

- **Acceptance Criteria:**
  - If a tenant's plan does not include `LIBRARY`, `TRANSPORT`, or `HOSTEL`, its sidebar items are hidden (or shown with a clean "Upgrade Plan" lock for Admin only) and API endpoints return `403 MODULE_NOT_IN_PLAN`.

### Module 14: Events, Holidays & Meetings `[CORE]`
- **Capabilities:**
  - Shared institution/class calendar for holidays, exams, PTMs (Parent-Teacher Meetings), and school events.
  - Meeting scheduling with RSVP and automated reminders (24h / 1h before).
  - Syncs with Online Classes schedule.

### Module 15: Online Classes `[CORE]`
- **Capabilities:**
  - Schedule live sessions linked to a course/section via **Zoom**, **Google Meet**, or built-in **Jitsi Meet** fallback.
  - Single-click "Join Class" button for eligible enrolled students/teachers; host credentials stored encrypted per tenant.
  - Auto-record attendance on join click; attach cloud/uploaded class **recording links** after session ends.
- **Acceptance Criteria:**
  - Only enrolled students and assigned teachers of that course can see and launch the Join link.

### Module 16: Staff & HR `[CORE]`
- **Capabilities:**
  - Staff/Faculty directory & profiles (qualifications, CNIC/tax ID, bank details encrypted, joining date, designation).
  - **Workload View:** Teaching hours/periods per week assigned to each teacher.
  - **Leave Management:** Leave types (casual, sick, earned), balance tracking, apply & Principal/Admin approval.
  - **Payroll Basics:** Monthly salary structure (basic + allowances - deductions/unpaid leaves), payslip generation (PDF), monthly payroll run summary.

### Module 17: Role-Based Dashboards & Analytics `[CORE]`
- **Capabilities:**
  - **Admin / Principal Dashboard:** Total enrollment, daily attendance %, fee collection vs pending dues, **At-Risk Students** list (attendance <75% or average score <50%), plan quota meters.
  - **HOD Dashboard:** Department pass rates, syllabus completion, pending grading backlog, faculty workload.
  - **Teacher Dashboard:** Today's timetable, ungraded submissions queue, live class shortcut, class attendance status.
  - **Student Dashboard:** Today's classes, upcoming assignment/exam deadlines, recent grades, attendance %.
  - **Parent Dashboard:** Child selector, attendance summary, pending fee dues, latest results, announcements.
  - **Accountant Dashboard:** Today's collections, pending bank challan verifications, overdue invoices.

### Module 18: Reports & Bulk Import/Export `[CORE]`
- **Capabilities:**
  - **PDF & Excel Export** across SIS rosters, attendance registers, gradebooks, report cards/transcripts, fee ledgers, defaulters, payroll, library/transport/hostel reports.
  - **CSV/Excel Bulk Import** (with downloadable templates, dry-run validation preview, row-level error report) for Students, Parents, Staff, Academic Structure, Question Banks, and Fee Structures.

### Module 19: Settings `[CORE]`
- **Capabilities:** Tenant branding, academic year & term settings, grading scales, attendance thresholds, late fee rules, notification templates (EN/UR), role permission customization, SSO/integrations config.

### Module 20: Audit Logs, Activity History & Backup/Restore `[CORE]`
- **Capabilities:**
  - Immutable **Audit Log** capturing actor, role, IP, action, target entity, before/after JSON diff (grade changes, fee edits/waivers, role changes, deletions, logins).
  - User-facing **Activity History** feed.
  - **Tenant Backup/Export:** Scheduled/on-demand full tenant JSON/CSV + documents archive export to R2 with time-limited download for Institution Admin.

### Module 21: Multi-Language (English / Urdu + RTL) & Theme `[CORE]`
- **Capabilities:**
  - Language switcher (`EN` / `UR`) persisted per user and defaulted per tenant.
  - Full **RTL (`dir="rtl"`)** layout mirroring (sidebar flips right, logical CSS margins/paddings, Urdu-compatible fonts like Noto Nastaliq/Noto Sans Arabic/IBM Plex Sans Arabic paired with Inter).
  - Light mode (default) + optional Dark mode toggle.

---

## Part B: Marketing & Subscription Website Modules (System 2 — Build After LMS)

### Module W1: Public Marketing & Pricing `[WEBSITE]`
- Landing page explaining K–12 & College capabilities, feature matrix, interactive pricing calculator (PKR & USD toggle), FAQ, demo request form.

### Module W2: Self-Serve Signup & Checkout `[WEBSITE]`
- Institution signup (institution name, desired subdomain slug with live availability check, admin name/email/phone, academic mode, plan & billing cycle monthly/annual).
- Checkout via **PayFast, JazzCash, EasyPaisa**, **Bank Transfer / Challan upload**, or pluggable **Stripe/Paddle**.
- Automated provisioning call to LMS upon payment confirmation (or immediately for Trial).

### Module W3: Customer Billing Portal `[WEBSITE]`
- View current plan, renewal date, LMS usage synced via webhooks (students, teachers, storage), invoice history + PDF receipts, upgrade/downgrade plan, switch payment method, cancel or reactivate subscription, direct "Open My LMS" button.

### Module W4: SaaS Owner Super-Admin Panel `[WEBSITE]`
- Manage subscription plans & feature flags/quotas.
- View all tenant customers, MRR/ARR/churn analytics, failed payments, and manual bank challan verification queue.
- Trigger tenant suspension, reactivation, grace-period extension, or retry failed LMS provisioning webhooks.
