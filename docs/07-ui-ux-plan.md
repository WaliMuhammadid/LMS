# 07 — UI/UX Plan & Design System

## 1. Design Philosophy & HCI Foundations

The interface is modeled after proven academic platforms (**Canvas, Moodle, Google Classroom**): **calm, predictable, clean, and task-focused**. No flashy gradients, heavy animations, or experimental navigation.

### HCI Principles Applied
1. **Consistency & Standards:** Fixed shell (**Left Sidebar** [right in RTL] + **Top Utility Bar** + **Breadcrumb + Content Area**), identical table/filter/form patterns across every module.
2. **Visibility of System Status:** Clear upload progress bars, exam countdown timer, saving/saved indicators, plan quota progress bars, and invoice status pills (`PAID`, `PENDING VERIFICATION`, `OVERDUE`).
3. **User Control & Freedom:** Confirmation dialogs with Undo/Cancel on destructive actions, draft-before-publish on lessons/announcements/exams, clear breadcrumb navigation.
4. **Error Prevention & Clear Recovery:** Inline Zod form validation, timetable collision warnings before save, CSV import dry-run preview showing exact row/column errors, human-readable error messages.
5. **Recognition Over Recall:** Familiar icons paired with text labels (`Calendar`, `BookOpen`, `Users`, `CreditCard`); never icon-only primary navigation.
6. **Minimalist Design & Visual Hierarchy:** Generous whitespace, max 3–4 KPI cards per dashboard row, progressive disclosure for advanced settings.
7. **Fitts's Law:** Minimum `40px x 40px` (`44px` on mobile) click/tap targets for attendance toggles, primary actions, and pagination.
8. **Accessibility (WCAG 2.1 AA):** >= 4.5:1 text contrast, visible keyboard focus rings, full Tab/Arrow keyboard navigation, semantic landmarks, screen-reader labels.

---

## 2. Design System Tokens

### 2.1 Color Palette (Neutral + Single Primary)
| Token | Light Mode (Default) | Dark Mode (Optional Toggle) | Usage |
|---|---|---|---|
| `--bg-canvas` | `#F8FAFC` (Slate 50) | `#0F172A` (Slate 900) | Page background |
| `--bg-surface` | `#FFFFFF` | `#1E293B` (Slate 800) | Cards, sidebar, modals |
| `--bg-subtle` | `#F1F5F9` (Slate 100) | `#334155` (Slate 700) | Table headers, hover rows |
| `--border-default` | `#E2E8F0` (Slate 200) | `#334155` (Slate 700) | Hairline dividers, inputs |
| `--text-primary` | `#0F172A` (Slate 900) | `#F8FAFC` (Slate 50) | Headings, body text |
| `--text-secondary` | `#475569` (Slate 600) | `#94A3B8` (Slate 400) | Labels, metadata |
| `--primary` *(Tenant-configurable within AA bounds)* | `#1D4ED8` (Academic Blue 700) | `#3B82F6` (Blue 500) | Primary buttons, active nav |
| `--primary-hover` | `#1E40AF` | `#60A5FA` | Button hover |
| `--success` | `#15803D` / `#DCFCE7` bg | `#22C55E` | Present, Paid, Passed |
| `--warning` | `#B45309` / `#FEF3C7` bg | `#F59E0B` | Late, Pending Challan, Grace |
| `--danger` | `#B91C1C` / `#FEE2E2` bg | `#EF4444` | Absent, Overdue, Suspended |

### 2.2 Typography & Bilingual (English LTR + Urdu RTL)
- **English UI Font:** `Inter` (body & UI), `JetBrains Mono` (invoice numbers, roll numbers, IDs, code).
- **Urdu UI Font:** `Noto Sans Arabic` / `IBM Plex Sans Arabic` for crisp UI legibility at `14px–16px`, plus `Noto Nastaliq Urdu` optional for official Urdu report card headers.
- **Type Scale:** `12px` (caption/meta), `14px` (body/table default), `16px` (lead/form), `20px` (section heading), `24px` (page title), `30px` (KPI metric).
- **RTL Implementation:** `<html lang="ur" dir="rtl">` + Tailwind CSS logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`). Icons with directional meaning (arrows, breadcrumbs) mirror automatically.

### 2.3 Spacing & Layout Grid
- **8px / 4px Spacing Scale:** `4, 8, 12, 16, 24, 32, 48px`.
- **Shell Dimensions:** Topbar `64px` height; Left Sidebar `256px` expanded / `72px` collapsed (drawer on `<768px` mobile); Content max-width `1360px` centered with `24px` gutter.

### 2.4 Core Reusable Component Library
- `AppShell` (Sidebar + Topbar with Global Search, Language `EN/UR` switch, Theme toggle, Notifications bell, User menu, Child switcher for Parents)
- `DataTable` (sortable, server-paginated, column visibility, CSV/Excel export button, empty/error states)
- `StatusBadge`, `StatCard`, `FormField`, `FileUploadDropzone` (R2 presigned), `RichTextEditor` (LTR/RTL aware), `CalendarGrid`, `ModalDrawer`, `ConfirmDialog`, `PlanLockBanner`.

---

## 3. Sitemap & Screen List per Role

### 3.1 LMS Application Sitemap
- `/login`, `/otp-verify`, `/set-password`, `/forgot-password`, `/2fa-challenge`, `/suspended`
- `/dashboard` (Role-tailored home)
- `/academics/*` (Campuses, Departments, Programs, Classes, Sections, Subjects, Timetable, Academic Years)
- `/sis/*` (Admissions, Students Directory, Student Profile, Guardians, Promotion/Transfer, ID Cards)
- `/courses/*` (Course List, Course Workspace: Modules/Lessons, Assignments, Quizzes, Question Bank, Gradebook, Forums, Live Classes)
- `/attendance/*` (Mark Attendance, Daily/Subject Register, Leave Requests, Attendance Reports)
- `/fees/*` (Fee Structures, Bulk Invoicing, Challan Verification Queue, Online Checkout, Receipts, Defaulters)
- `/communication/*` (Announcements, Messages/Parent-Teacher Chat, Notifications Center)
- `/calendar` (Events, Holidays, PTMs, Meetings)
- `/hr/*` (Staff Directory, Workload, Staff Leaves, Payroll & Payslips)
- `/analytics` & `/reports` (Performance, At-Risk Students, PDF/Excel Export Hub)
- `/optional/*` (Library, Transport, Hostel — shown only when plan-enabled)
- `/settings/*` (Branding, Academic Rules, Grading Scales, Roles/RBAC, Notification Templates, SSO, Audit Logs, Bulk Import, Backups)

### 3.2 Task-Focused Screens per Role
| Role | Primary Dashboard Focus | Key Screens |
|---|---|---|
| **Institution Admin** | Enrollment KPIs, Today's Attendance %, Fee Summary, Plan Quota Meters | All Settings, SIS, Structure, Users/Roles, Imports, Backups, Reports |
| **Principal / Dean** | Institution Performance, At-Risk Students Alert List, Pending Leave/Promotion Approvals | Analytics, Grade Moderation, Attendance Reports, Staff Workload, Calendar |
| **HOD** | Department Course Coverage, Ungraded Backlog, Dept Pass Rate | Dept Courses, Timetable, Question Bank, Gradebook Moderation, Staff Workload |
| **Teacher** | Today's Timetable, "Mark Attendance" CTA, Ungraded Submissions Queue, Next Live Class | My Courses, Lesson Builder, Assignment Grader, Quiz Builder, Attendance Sheet, Parent Messages |
| **Student** | Today's Classes, Due Soon (Assignments/Quizzes), Attendance %, Recent Grades | Course Player, Assignment Submit, Timed Exam Runner, My Grades/Transcript, Fee Challans, Calendar |
| **Parent / Guardian** | Child Switcher, Child Attendance Alert, Fee Due Card + Pay CTA, Latest Marks | Child Overview, Attendance & Leave Apply, Report Cards, Fee Payment/Challan Upload, Teacher Chat |
| **Accountant** | Today's Collections, Pending Challans to Verify, Defaulters Count | Fee Structures, Invoice Generator, Challan Verification, Payment Ledger, Defaulter Reports, Payroll |
| **Librarian** *(Optional)* | Issued Books Today, Overdue Returns | Book Catalog, Issue/Return Desk, Fine Ledger |
| **Staff** | Today's Schedule, Leave Balance, Payslips | My Leaves, Payslips, Assigned Transport/Hostel Roster |

### 3.3 Marketing & Subscription Website Sitemap (System 2)
- Public: `/`, `/features`, `/pricing`, `/contact`
- Auth & Checkout: `/signup`, `/checkout/[plan]`, `/checkout/status`
- Customer Billing Portal: `/portal`, `/portal/invoices`, `/portal/plan`, `/portal/usage`
- SaaS Super-Admin: `/admin`, `/admin/customers`, `/admin/plans`, `/admin/challans`, `/admin/revenue`, `/admin/provisioning`

---

## 4. Stitch MCP Design-First Workflow (Mandatory Before Coding UI)

In Phase 2, **before writing frontend JSX/TSX for any module**, we will:
1. Create a dedicated Stitch project (`LMS SaaS Platform`) and establish the base Design System (`apply_design_system`).
2. Generate high-fidelity Stitch screens module by module (Auth & Shell -> Role Dashboards -> SIS & Structure -> Courses/Assignments/Quizzes -> Attendance & Gradebook -> Fees -> Communication -> Optional Modules -> Urdu RTL samples -> Marketing Website & Billing Portal).
3. Present the Stitch screen previews to the user for **explicit visual approval** before implementing that module's React/Next.js UI.

---

## 5. HCI Compliance Checklist (Gate for Every Screen)

- [ ] Does the screen have a single clear primary action?
- [ ] Are all navigation items labeled (icon + text, no cryptic icons)?
- [ ] Are interactive targets >= `40x40px` desktop / `44x44px` mobile?
- [ ] Does text contrast meet WCAG 2.1 AA (>= 4.5:1 normal, >= 3:1 large)?
- [ ] Can all forms, modals, and tables be operated via keyboard (`Tab`, `Enter`, `Esc`)?
- [ ] Are loading skeletons, empty states, and actionable error messages present?
- [ ] Is full Urdu RTL mirroring verified without clipped labels or overlapping badges?
