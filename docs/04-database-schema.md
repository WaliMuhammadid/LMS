# 04 — Database Schema & ERD Specification

## 1. Two-Database Separation Rule

Per the SaaS Architecture:
- **Database A (`lms_db`):** Stores all institution academic, SIS, LMS, HR, fee, communication, and optional module data.
- **Database B (`billing_db`):** Stores marketing leads, SaaS plans, customer accounts, subscriptions, SaaS invoices, gateway transactions, and provisioning logs.
- **Strict Isolation:** There are **NO cross-database foreign keys**. The only shared correlation identifiers are `tenant_id` (UUID) and `subscription_id` (UUID), kept consistent via signed server-to-server APIs and webhooks.

---

## 2. Database A: LMS Application (`lms_db`) — Mermaid ERD

> All tenant-scoped tables contain `tenant_id UUID NOT NULL` and are protected by PostgreSQL Row-Level Security (RLS).

```mermaid
erDiagram
    TENANTS ||--o{ TENANT_DOMAINS : has
    TENANTS ||--|| TENANT_ENTITLEMENTS : enforces
    TENANTS ||--o{ USERS : owns
    TENANTS ||--o{ ROLES : defines
    TENANTS ||--o{ CAMPUSES : owns
    TENANTS ||--o{ ACADEMIC_YEARS : configures

    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ USER_ROLES : maps
    ROLES ||--o{ ROLE_PERMISSIONS : grants
    USERS ||--o{ USER_SESSIONS : maintains
    USERS ||--o{ OTP_TOKENS : verifies

    CAMPUSES ||--o{ DEPARTMENTS : contains
    DEPARTMENTS ||--o{ PROGRAMS : offers
    PROGRAMS ||--o{ CLASSES : structures
    CLASSES ||--o{ SECTIONS : divides
    ACADEMIC_YEARS ||--o{ TERMS : contains

    USERS ||--o| STUDENTS : profile
    USERS ||--o| GUARDIANS : profile
    USERS ||--o| STAFF_PROFILES : profile
    STUDENTS }o--o{ GUARDIANS : linked_via_student_guardians
    STUDENTS ||--o{ ENROLLMENTS : enrolled_in
    SECTIONS ||--o{ ENROLLMENTS : contains

    SUBJECTS ||--o{ COURSE_OFFERINGS : instantiated_as
    SECTIONS ||--o{ COURSE_OFFERINGS : scheduled_for
    TERMS ||--o{ COURSE_OFFERINGS : runs_in
    STAFF_PROFILES ||--o{ COURSE_OFFERINGS : teaches

    COURSE_OFFERINGS ||--o{ COURSE_MODULES : organizes
    COURSE_MODULES ||--o{ LESSONS : contains
    COURSE_OFFERINGS ||--o{ TIMETABLE_SLOTS : schedules
    COURSE_OFFERINGS ||--o{ LIVE_SESSIONS : hosts

    COURSE_OFFERINGS ||--o{ ASSIGNMENTS : assigns
    ASSIGNMENTS ||--o{ ASSIGNMENT_SUBMISSIONS : receives
    COURSE_OFFERINGS ||--o{ QUIZZES : evaluates
    QUIZZES ||--o{ QUIZ_QUESTIONS : includes
    QUIZZES ||--o{ QUIZ_ATTEMPTS : tracks

    COURSE_OFFERINGS ||--o{ GRADEBOOK_ENTRIES : records
    STUDENTS ||--o{ TERM_RESULTS : earns
    STUDENTS ||--o{ ATTENDANCE_RECORDS : marks
    STUDENTS ||--o{ LEAVE_REQUESTS : submits

    TENANTS ||--o{ FEE_STRUCTURES : defines
    STUDENTS ||--o{ FEE_INVOICES : billed
    FEE_INVOICES ||--o{ FEE_PAYMENTS : settled_by

    TENANTS ||--o{ ANNOUNCEMENTS : broadcasts
    TENANTS ||--o{ CONVERSATIONS : hosts
    CONVERSATIONS ||--o{ MESSAGES : contains
    TENANTS ||--o{ AUDIT_LOGS : logs
```

---

## 3. Core Tables in `lms_db`

### 3.1 Tenancy, Entitlements & Auth
| Table | Key Columns & Types | Notes & Indexes |
|---|---|---|
| `tenants` | `id` (UUID PK), `subscription_id` (UUID UNIQUE), `slug` (VARCHAR UNIQUE), `name`, `academic_mode` (`K12_SCHOOL` \| `COLLEGE_UNIVERSITY` \| `HYBRID`), `status` (`TRIAL` \| `ACTIVE` \| `GRACE_PERIOD` \| `SUSPENDED` \| `CANCELLED`), `branding_json` (JSONB), `settings_json` (JSONB), `timezone`, `default_locale` (`en` \| `ur`), `currency` (`PKR`), `created_at` | `idx_tenants_slug`, `idx_tenants_subscription_id` |
| `tenant_domains` | `id` (UUID PK), `tenant_id` (FK), `domain` (VARCHAR UNIQUE), `is_primary` (BOOL), `verified_at` | Supports custom CNAME domains |
| `tenant_entitlements` | `tenant_id` (UUID PK, FK), `plan_code`, `max_students` (INT), `max_teachers` (INT), `max_storage_bytes` (BIGINT), `enabled_modules` (JSONB array), `current_students` (INT), `current_teachers` (INT), `current_storage_bytes` (BIGINT), `synced_at` | Updated via Website provisioning/webhooks |
| `users` | `id` (UUID PK), `tenant_id` (FK), `email` (nullable), `phone` (nullable), `password_hash` (TEXT nullable until onboarding), `full_name`, `full_name_ur`, `avatar_url`, `locale` (`en`\|`ur`), `theme` (`light`\|`dark`), `status` (`PENDING_SETUP`\|`ACTIVE`\|`LOCKED`\|`DISABLED`), `two_fa_enabled` (BOOL), `two_fa_secret_enc` (TEXT), `failed_attempts` (INT), `locked_until`, `last_login_at` | Unique `(tenant_id, email)` partial, Unique `(tenant_id, phone)` partial |
| `roles` | `id` (UUID PK), `tenant_id` (FK), `code` (`INSTITUTION_ADMIN`, `TEACHER`, etc.), `name`, `is_system` (BOOL) | Unique `(tenant_id, code)` |
| `role_permissions` | `id`, `tenant_id`, `role_id` (FK), `resource` (VARCHAR), `action` (`READ`\|`CREATE`\|`UPDATE`\|`DELETE`\|`APPROVE`\|`EXPORT`), `scope` (`ALL`\|`CAMPUS`\|`DEPARTMENT`\|`ASSIGNED`\|`SELF`) | Unique `(tenant_id, role_id, resource, action)` |
| `user_roles` | `id`, `tenant_id`, `user_id` (FK), `role_id` (FK), `campus_id` (nullable), `department_id` (nullable) | Enables scoped HOD / Campus Admin |
| `user_sessions` | `id` (UUID PK), `tenant_id`, `user_id` (FK), `refresh_token_hash`, `device_info`, `ip_address`, `expires_at`, `revoked_at` | `idx_sessions_user (tenant_id, user_id)` |
| `auth_tokens` | `id`, `tenant_id`, `user_id` (FK), `purpose` (`SET_PASSWORD`\|`RESET_PASSWORD`\|`LOGIN_OTP`\|`2FA_BACKUP`), `token_hash`, `expires_at`, `used_at` | Single-use hashed tokens |
| `sso_providers` | `id`, `tenant_id`, `protocol` (`OIDC`\|`SAML`), `name`, `client_id`, `config_enc` (JSONB encrypted), `enabled` (BOOL) | Ready for Google/Microsoft/SAML |

### 3.2 Academic Structure & SIS
| Table | Key Columns | Indexes |
|---|---|---|
| `campuses` | `id`, `tenant_id`, `name`, `code`, `address`, `is_main` | `(tenant_id, code)` |
| `departments` | `id`, `tenant_id`, `campus_id`, `name`, `code`, `hod_user_id` | `(tenant_id, campus_id)` |
| `programs` | `id`, `tenant_id`, `department_id`, `name`, `degree_type` (`K12`\|`INTERMEDIATE`\|`BS`\|`MS`), `total_semesters` | `(tenant_id, department_id)` |
| `classes` | `id`, `tenant_id`, `program_id` (nullable in K12), `name` (e.g., Grade 9 / BSCS-Sem 1), `level_order` | `(tenant_id, level_order)` |
| `sections` | `id`, `tenant_id`, `class_id`, `name` (A, B, Morning), `capacity`, `homeroom_teacher_id` | `(tenant_id, class_id)` |
| `academic_years` | `id`, `tenant_id`, `name` (2026-2027), `start_date`, `end_date`, `is_active` | `(tenant_id, is_active)` |
| `terms` | `id`, `tenant_id`, `academic_year_id`, `name` (Term 1 / Fall 2026), `start_date`, `end_date`, `is_active` | `(tenant_id, academic_year_id)` |
| `subjects` | `id`, `tenant_id`, `department_id`, `code`, `name`, `name_ur`, `credit_hours` (DECIMAL), `is_elective` | `(tenant_id, code)` |
| `students` | `id`, `tenant_id`, `user_id` (FK), `admission_no`, `roll_no`, `dob`, `gender`, `bform_cnic`, `admission_status`, `admission_date`, `blood_group`, `documents_json`, `qr_code_token` | Unique `(tenant_id, admission_no)` |
| `guardians` | `id`, `tenant_id`, `user_id` (FK), `cnic`, `occupation`, `address` | `(tenant_id, user_id)` |
| `student_guardians` | `id`, `tenant_id`, `student_id`, `guardian_id`, `relation`, `is_primary_contact`, `can_pickup` | Unique `(tenant_id, student_id, guardian_id)` |
| `enrollments` | `id`, `tenant_id`, `student_id`, `academic_year_id`, `campus_id`, `class_id`, `section_id`, `status` (`ACTIVE`\|`PROMOTED`\|`TRANSFERRED`\|`GRADUATED`\|`WITHDRAWN`) | `(tenant_id, academic_year_id, section_id)` |
| `course_offerings` | `id`, `tenant_id`, `term_id`, `section_id`, `subject_id`, `teacher_id`, `grading_scale_id` | `(tenant_id, term_id, section_id)` |
| `timetable_slots` | `id`, `tenant_id`, `course_offering_id`, `day_of_week` (0-6), `start_time`, `end_time`, `room_name` | `(tenant_id, day_of_week, start_time)` |

### 3.3 LMS: Courses, Assignments, Quizzes, Gradebook, Online Classes
| Table | Key Columns | Indexes |
|---|---|---|
| `course_modules` | `id`, `tenant_id`, `course_offering_id`, `title`, `sort_order`, `is_published` | `(tenant_id, course_offering_id, sort_order)` |
| `lessons` | `id`, `tenant_id`, `module_id`, `title`, `content_type` (`TEXT`\|`VIDEO`\|`FILE`\|`LINK`), `body_html`, `media_url`, `file_size_bytes`, `duration_sec`, `sort_order`, `is_published` | `(tenant_id, module_id, sort_order)` |
| `lesson_progress` | `id`, `tenant_id`, `lesson_id`, `student_id`, `completed_at` | Unique `(tenant_id, lesson_id, student_id)` |
| `assignments` | `id`, `tenant_id`, `course_offering_id`, `title`, `instructions_html`, `attachments_json`, `max_score`, `weight_percent`, `due_at`, `cutoff_at`, `late_policy` (`NO_LATE`\|`PENALTY_PER_DAY`\|`ALLOW`), `late_penalty_pct`, `allow_resubmit`, `rubric_json`, `is_published` | `(tenant_id, course_offering_id, due_at)` |
| `assignment_submissions` | `id`, `tenant_id`, `assignment_id`, `student_id`, `attempt_no`, `text_body`, `files_json`, `submitted_at`, `is_late`, `score`, `feedback_html`, `graded_by`, `graded_at`, `status` | `(tenant_id, assignment_id, student_id)` |
| `question_bank` | `id`, `tenant_id`, `subject_id`, `created_by`, `question_type` (`MCQ_SINGLE`\|`MCQ_MULTI`\|`TRUE_FALSE`\|`SHORT`\|`LONG`), `difficulty`, `prompt_html`, `options_json`, `correct_answer_json`, `default_marks`, `tags` | `(tenant_id, subject_id)` |
| `quizzes` | `id`, `tenant_id`, `course_offering_id`, `title`, `duration_minutes`, `starts_at`, `ends_at`, `max_attempts`, `shuffle_questions`, `negative_marking_pct`, `publish_results_mode`, `total_marks` | `(tenant_id, course_offering_id)` |
| `quiz_questions` | `id`, `tenant_id`, `quiz_id`, `question_id`, `marks`, `sort_order` | `(tenant_id, quiz_id, sort_order)` |
| `quiz_attempts` | `id`, `tenant_id`, `quiz_id`, `student_id`, `started_at`, `submitted_at`, `answers_json`, `auto_score`, `manual_score`, `total_score`, `tab_switches`, `status` | `(tenant_id, quiz_id, student_id)` |
| `grading_scales` | `id`, `tenant_id`, `name`, `scale_type` (`PERCENTAGE`\|`GPA_4`), `rules_json` (`[{min,max,grade,gpa}]`), `is_default` | `(tenant_id, is_default)` |
| `gradebook_entries` | `id`, `tenant_id`, `course_offering_id`, `student_id`, `source_type` (`ASSIGNMENT`\|`QUIZ`\|`EXAM`\|`MANUAL`), `source_id`, `score`, `max_score`, `weight` | `(tenant_id, course_offering_id, student_id)` |
| `term_results` | `id`, `tenant_id`, `term_id`, `student_id`, `total_marks`, `obtained_marks`, `percentage`, `term_gpa`, `cgpa`, `letter_grade`, `rank`, `is_published`, `report_pdf_url` | Unique `(tenant_id, term_id, student_id)` |
| `live_sessions` | `id`, `tenant_id`, `course_offering_id`, `provider` (`ZOOM`\|`GOOGLE_MEET`\|`JITSI`), `meeting_id`, `join_url`, `host_url_enc`, `starts_at`, `duration_min`, `recording_url`, `status` | `(tenant_id, course_offering_id, starts_at)` |

### 3.4 Attendance, Fees, HR, Communication, Calendar, Audit & Optional Modules
| Table | Key Columns | Notes |
|---|---|---|
| `attendance_records` | `id`, `tenant_id`, `student_id`, `section_id`, `course_offering_id` (nullable for daily mode), `date`, `status` (`PRESENT`\|`ABSENT`\|`LATE`\|`EXCUSED`\|`HALF_DAY`), `marked_by`, `remarks` | Unique `(tenant_id, student_id, date, COALESCE(course_offering_id, ...))` |
| `leave_requests` | `id`, `tenant_id`, `requester_user_id`, `student_id` (nullable), `staff_id` (nullable), `leave_type`, `from_date`, `to_date`, `reason`, `attachment_url`, `status`, `reviewed_by` | Covers student & staff leaves |
| `fee_structures` | `id`, `tenant_id`, `academic_year_id`, `class_id`, `name`, `components_json`, `frequency`, `due_day` | `(tenant_id, academic_year_id)` |
| `fee_invoices` | `id`, `tenant_id`, `invoice_no`, `student_id`, `fee_structure_id`, `billing_month`, `due_date`, `subtotal`, `discount_amount`, `late_fee`, `total_amount`, `paid_amount`, `status` (`UNPAID`\|`PARTIAL`\|`PAID`\|`OVERDUE`\|`CANCELLED`), `challan_pdf_url` | Unique `(tenant_id, invoice_no)` |
| `fee_payments` | `id`, `tenant_id`, `invoice_id`, `amount`, `method` (`PAYFAST`\|`JAZZCASH`\|`EASYPAISA`\|`BANK_CHALLAN`\|`CASH`\|`STRIPE`), `gateway_ref`, `challan_image_url`, `verification_status` (`PENDING`\|`VERIFIED`\|`REJECTED`), `verified_by`, `receipt_no`, `paid_at` | `(tenant_id, invoice_id)`, unique `(tenant_id, gateway_ref)` |
| `staff_profiles` | `id`, `tenant_id`, `user_id`, `employee_code`, `department_id`, `designation`, `joining_date`, `cnic`, `basic_salary`, `allowances_json`, `bank_account_enc` | Unique `(tenant_id, employee_code)` |
| `payroll_runs` | `id`, `tenant_id`, `month_year`, `status`, `total_disbursed`, `items_json` (or `payroll_items` table) | `(tenant_id, month_year)` |
| `announcements` | `id`, `tenant_id`, `author_id`, `title`, `body_html`, `target_scope` (`ALL`\|`ROLE`\|`CLASS`\|`SECTION`), `target_ids`, `is_pinned`, `published_at` | `(tenant_id, published_at DESC)` |
| `conversations` & `messages` | `conversations(id, tenant_id, type[DM\|GROUP\|FORUM], course_offering_id, title)` / `messages(id, tenant_id, conversation_id, sender_id, body, attachments_json, created_at)` | `(tenant_id, conversation_id, created_at)` |
| `notifications` | `id`, `tenant_id`, `user_id`, `channel` (`IN_APP`\|`EMAIL`\|`SMS`\|`PUSH`\|`WHATSAPP`), `event_type`, `title`, `body`, `status` (`QUEUED`\|`SENT`\|`FAILED`), `read_at`, `provider_msg_id` | Partitioned monthly at scale |
| `calendar_events` | `id`, `tenant_id`, `title`, `event_type` (`HOLIDAY`\|`EXAM`\|`EVENT`\|`MEETING`), `starts_at`, `ends_at`, `target_scope`, `rsvp_enabled` | `(tenant_id, starts_at)` |
| `audit_logs` | `id`, `tenant_id`, `actor_user_id`, `actor_role`, `action`, `entity_type`, `entity_id`, `before_json`, `after_json`, `ip_address`, `user_agent`, `created_at` | Append-only; `(tenant_id, created_at DESC)` |
| `backup_exports` | `id`, `tenant_id`, `requested_by`, `status`, `file_url`, `file_size_bytes`, `expires_at`, `created_at` | Tenant backup/restore tracking |
| **Optional: Library** | `library_books(id, tenant_id, isbn, title, author, category, total_copies, available_copies)`, `library_issues(id, tenant_id, book_id, borrower_user_id, issued_at, due_at, returned_at, fine_amount)` | Gated by `LIBRARY` module |
| **Optional: Transport** | `transport_vehicles(id, tenant_id, reg_no, capacity, driver_name, driver_phone)`, `transport_routes(id, tenant_id, vehicle_id, name, stops_json)`, `transport_assignments(id, tenant_id, student_id, route_id, stop_name)` | Gated by `TRANSPORT` module |
| **Optional: Hostel** | `hostel_buildings(id, tenant_id, name, gender_type)`, `hostel_rooms(id, tenant_id, building_id, room_no, bed_capacity)`, `hostel_allocations(id, tenant_id, student_id, room_id, bed_no, status)` | Gated by `HOSTEL` module |

---

## 4. Row-Level Security (RLS) Policy Pattern (`lms_db`)

```sql
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE students FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_students ON students
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid)
    WITH CHECK (tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')::uuid);
```
Every Prisma request wraps queries in `prisma.$transaction` after executing `SELECT set_config('app.current_tenant_id', $tenantId, true);`.

---

## 5. Database B: Marketing & Subscription Website (`billing_db`) — Mermaid ERD

```mermaid
erDiagram
    PLANS ||--o{ SUBSCRIPTIONS : defines
    CUSTOMERS ||--o{ SUBSCRIPTIONS : owns
    SUBSCRIPTIONS ||--o{ SAAS_INVOICES : bills
    SAAS_INVOICES ||--o{ SAAS_PAYMENTS : paid_by
    SUBSCRIPTIONS ||--o{ TENANT_USAGE_SNAPSHOTS : syncs
    SUBSCRIPTIONS ||--o{ PROVISIONING_LOGS : tracks
    PLATFORM_ADMINS ||--o{ SAAS_PAYMENTS : verifies
    PLATFORM_ADMINS ||--o{ PLATFORM_AUDIT_LOGS : logs
```

### Core Tables in `billing_db`
| Table | Key Columns | Notes |
|---|---|---|
| `platform_admins` | `id`, `email`, `password_hash`, `full_name`, `role` (`OWNER`\|`FINANCE`\|`SUPPORT`), `two_fa_secret_enc` | Separate auth from LMS |
| `plans` | `id`, `code` (`STARTER`\|`GROWTH`\|`CAMPUS_PRO`\|`ENTERPRISE`), `name`, `price_monthly_pkr`, `price_annual_pkr`, `price_monthly_usd`, `max_students`, `max_teachers`, `max_storage_gb`, `included_modules` (JSONB), `trial_days`, `is_active` | Configurable via Super-Admin |
| `customers` | `id` (UUID PK), `email` (UNIQUE), `password_hash`, `full_name`, `phone`, `institution_name`, `preferred_slug`, `academic_mode`, `country`, `created_at` | Billing Portal login |
| `subscriptions` | `id` (UUID PK), `customer_id` (FK), `plan_id` (FK), `lms_tenant_id` (UUID nullable until provisioned), `lms_subdomain`, `status` (`TRIALING`\|`PENDING_PAYMENT`\|`ACTIVE`\|`PAST_DUE`\|`GRACE_PERIOD`\|`SUSPENDED`\|`CANCELLED`), `billing_cycle` (`MONTHLY`\|`ANNUAL`), `current_period_start`, `current_period_end`, `grace_ends_at`, `cancel_at_period_end` | `lms_tenant_id` is logical ref only (NO FK) |
| `saas_invoices` | `id`, `subscription_id` (FK), `invoice_no` (UNIQUE), `amount`, `currency`, `status` (`OPEN`\|`PAID`\|`VOID`\|`OVERDUE`), `due_at`, `paid_at`, `pdf_url` | SaaS billing ledger |
| `saas_payments` | `id`, `invoice_id` (FK), `gateway` (`PAYFAST`\|`JAZZCASH`\|`EASYPAISA`\|`BANK_CHALLAN`\|`STRIPE`), `amount`, `currency`, `gateway_tx_id`, `challan_proof_url`, `status` (`PENDING`\|`SUCCEEDED`\|`FAILED`\|`REJECTED`), `verified_by_admin_id`, `raw_payload_json` | Idempotent `gateway_tx_id` |
| `tenant_usage_snapshots` | `id`, `subscription_id` (FK), `lms_tenant_id`, `students_count`, `teachers_count`, `storage_bytes`, `recorded_at` | Pushed by LMS webhook |
| `provisioning_logs` | `id`, `subscription_id` (FK), `action` (`CREATE_TENANT`\|`SYNC_PLAN`\|`SUSPEND`\|`REACTIVATE`), `idempotency_key`, `request_payload`, `response_code`, `status` (`SUCCESS`\|`FAILED`\|`RETRYING`), `attempts` | Retry queue observability |
| `marketing_leads` | `id`, `name`, `email`, `phone`, `institution_name`, `student_count_est`, `message`, `status`, `created_at` | Demo requests |
