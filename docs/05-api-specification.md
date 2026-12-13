# 05 — API Specification

## 1. API Design Standards

- **Base URLs:**
  - **LMS Public/Tenant API:** `https://api.lmsplatform.com/api/v1` (Tenant resolved via `Host` / `X-Tenant-Slug` header + JWT `tenantId` claim)
  - **LMS Internal SaaS Provisioning API:** `https://api.lmsplatform.com/internal/v1` (Server-to-Server only; never exposed to browser clients)
  - **Website API / Webhooks:** `https://lmsplatform.com/api/v1`
- **Response Envelope:**
```json
{
  "success": true,
  "data": { },
  "meta": { "page": 1, "limit": 25, "total": 140 },
  "requestId": "req_01J9..."
}
```
- **Standard Error Format:**
```json
{
  "success": false,
  "error": {
    "code": "PLAN_LIMIT_EXCEEDED",
    "message": "Maximum student limit (500) reached for your current plan.",
    "details": { "resource": "students", "limit": 500, "current": 500 }
  },
  "requestId": "req_01J9..."
}
```
- **HTTP Status Codes:** `200 OK`, `201 Created`, `400 Validation Error`, `401 Unauthorized`, `403 Forbidden / Plan Blocked / Tenant Suspended`, `404 Not Found`, `409 Conflict (Duplicate / Timetable Collision)`, `429 Rate Limited`, `500 Internal Error`.

---

## 2. Server-to-Server Integration APIs (Website <-> LMS)

### 2.1 Security Model for Inter-System Calls
Every request between **Marketing Website** and **LMS API** MUST include:
1. `X-Service-Key`: Rotating API key (`Bearer` / key ID)
2. `X-Timestamp`: Unix epoch seconds (reject if skew > 300s to prevent replay attacks)
3. `X-Signature`: `HMAC-SHA256(shared_secret, timestamp + "." + raw_body)`
4. `Idempotency-Key`: UUID v4 so retries never create duplicate tenants.

### 2.2 Website -> LMS: Provisioning & Lifecycle Endpoints

#### `POST /internal/v1/tenants/provision`
Called by Website immediately after payment confirmation (or Trial start).
- **Request:**
```json
{
  "subscriptionId": "sub_8f2a...",
  "institutionName": "Crescent Grammar School",
  "slug": "crescent-grammar",
  "academicMode": "K12_SCHOOL",
  "defaultLocale": "en",
  "currency": "PKR",
  "admin": {
    "fullName": "Tariq Mahmood",
    "email": "tariq@crescent.edu.pk",
    "phone": "+923001234567"
  },
  "plan": {
    "planCode": "GROWTH",
    "status": "ACTIVE",
    "maxStudents": 1000,
    "maxTeachers": 100,
    "maxStorageBytes": 53687091200,
    "enabledModules": ["LIBRARY", "TRANSPORT"]
  }
}
```
- **Response (`201 Created`):**
```json
{
  "success": true,
  "data": {
    "tenantId": "ten_9c11...",
    "subscriptionId": "sub_8f2a...",
    "lmsLoginUrl": "https://crescent-grammar.lmsplatform.com/login",
    "adminUserId": "usr_44d1...",
    "onboardingEmailQueued": true
  }
}
```
*(LMS automatically generates a single-use 24-hour `SET_PASSWORD` token and emails the admin with `lmsLoginUrl` + `set-password?token=...`. Passwords are NEVER sent in API payloads.)*

#### `PUT /internal/v1/tenants/:tenantId/entitlements`
Called on Plan Upgrade, Downgrade, or Add-on purchase.
- **Request:** `{ "planCode": "CAMPUS_PRO", "maxStudents": 3000, "maxTeachers": 250, "maxStorageBytes": 214748364800, "enabledModules": ["LIBRARY","TRANSPORT","HOSTEL"] }`

#### `POST /internal/v1/tenants/:tenantId/lifecycle`
Called on Trial Expiry, Grace Period, Suspension, Reactivation, or Cancellation.
- **Request:** `{ "status": "SUSPENDED", "reason": "INVOICE_PAST_DUE", "graceEndsAt": null }`

#### `POST /internal/v1/tenants/:tenantId/admin-reset-onboarding`
Re-sends the secure "Set Your Password" email if an admin missed the first link.

### 2.3 LMS -> Website: Signed Webhooks

#### `POST https://lmsplatform.com/api/v1/webhooks/lms-events`
- **Events:**
  - `tenant.usage.reported` (periodic/daily snapshot: `studentsCount`, `teachersCount`, `storageBytes`)
  - `tenant.provision.completed`
  - `tenant.domain.verified`

---

## 3. Core LMS Application REST Endpoints (`/api/v1`)

### 3.1 Authentication & Sessions
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/auth/login` | Email or phone + password login | Public |
| `POST` | `/auth/otp/request` | Request SMS/Email OTP for login or verification | Public |
| `POST` | `/auth/otp/verify` | Verify OTP & issue access/refresh tokens | Public |
| `POST` | `/auth/set-password` | Set initial password via onboarding token | Token |
| `POST` | `/auth/password/forgot` & `/reset` | Forgot/reset password flow | Public |
| `POST` | `/auth/2fa/setup` & `/verify` | Enable/verify TOTP 2FA | Authenticated |
| `POST` | `/auth/refresh` & `/logout` | Refresh token rotation & logout | Refresh cookie |
| `GET/DELETE` | `/auth/sessions`, `/auth/sessions/:id` | List & revoke active device sessions | Authenticated |
| `GET` | `/auth/sso/:provider/callback` | OIDC / SAML 2.0 callback (SSO-ready) | Public |

### 3.2 Tenant, Settings, Roles, Audit & Backups
| Method | Endpoint | Description |
|---|---|---|
| `GET/PATCH` | `/tenant/branding`, `/tenant/settings` | Branding, K12/College mode, locale, academic year |
| `GET` | `/tenant/entitlements` | Current plan limits & live usage meters |
| `GET/POST/PATCH` | `/roles`, `/roles/:id/permissions` | List/customize 10 roles & granular permissions |
| `GET` | `/audit-logs` | Filterable immutable audit trail + CSV export |
| `POST/GET` | `/backups`, `/backups/:id/download` | Trigger & download tenant backup archive |
| `POST` | `/imports/:entity` (dry-run & commit) | Bulk CSV/Excel import (`students`, `staff`, `questions`) |

### 3.3 SIS & Academic Structure
- `GET/POST/PATCH /campuses`, `/departments`, `/programs`, `/classes`, `/sections`, `/subjects`, `/academic-years`, `/terms`
- `GET/POST/PATCH /admissions`, `POST /admissions/:id/approve`
- `GET/POST/PATCH /students`, `GET /students/:id/id-card.pdf`, `POST /students/promote`
- `GET/POST/PATCH /guardians`, `POST /students/:id/guardians`
- `GET/POST/PATCH /course-offerings`, `GET/POST /timetable/slots` (returns `409` on teacher/room conflict)

### 3.4 Courses, Assignments, Quizzes, Gradebook & Online Classes
- `GET/POST/PATCH /courses/:id/modules`, `POST /modules/:id/lessons`, `POST /lessons/:id/complete`
- `POST /uploads/presign` (checks tenant `max_storage_bytes` before issuing R2 signed PUT URL)
- `GET/POST/PATCH /courses/:id/assignments`, `POST /assignments/:id/submissions`, `PATCH /submissions/:id/grade`
- `GET/POST /question-bank`, `GET/POST /courses/:id/quizzes`, `POST /quizzes/:id/start`, `PUT /quiz-attempts/:id/autosave`, `POST /quiz-attempts/:id/submit`, `PATCH /quiz-attempts/:id/grade`
- `GET/PATCH /courses/:id/gradebook`, `GET/POST /grading-scales`, `POST /terms/:id/results/publish`, `GET /students/:id/transcript.pdf`
- `GET/POST /courses/:id/live-sessions`, `POST /live-sessions/:id/join`, `PATCH /live-sessions/:id/recording`

### 3.5 Attendance, Communication, Calendar, HR & Fees
- `GET /attendance`, `POST /attendance/bulk`, `GET /attendance/reports/export`
- `GET/POST /leave-requests`, `PATCH /leave-requests/:id/review`
- `GET/POST /announcements`, `GET/POST /conversations`, `POST /conversations/:id/messages`, `GET/PATCH /notifications`
- `GET/POST /calendar/events`, `POST /calendar/events/:id/rsvp`
- `GET/POST /staff`, `GET /staff/:id/workload`, `GET/POST /payroll/runs`, `GET /payroll/:id/payslip.pdf`
- `GET/POST /fee-structures`, `POST /fee-invoices/generate-bulk`, `GET /fee-invoices`, `GET /fee-invoices/:id/challan.pdf`
- `POST /fee-payments/initiate` (PayFast/JazzCash/EasyPaisa/Stripe adapter), `POST /fee-payments/challan-upload`, `PATCH /fee-payments/:id/verify`, `POST /webhooks/payments/:gateway`

### 3.6 Optional Modules (`403 MODULE_NOT_IN_PLAN` if gated)
- **Library:** `/library/books`, `/library/issues`, `/library/returns`
- **Transport:** `/transport/vehicles`, `/transport/routes`, `/transport/assignments`
- **Hostel:** `/hostel/buildings`, `/hostel/rooms`, `/hostel/allocations`, `/hostel/gate-passes`

---

## 4. Marketing & Subscription Website Endpoints (`lmsplatform.com/api/v1`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/plans` | Public pricing & feature matrix |
| `POST` | `/leads/demo` | Submit demo/contact inquiry |
| `GET` | `/tenants/check-slug?slug=...` | Live subdomain availability check |
| `POST` | `/auth/signup-checkout` | Create customer, subscription, invoice & start payment |
| `POST` | `/payments/webhook/:gateway` | PayFast/JazzCash/EasyPaisa/Stripe IPN -> triggers LMS Provisioning |
| `POST` | `/portal/challan-upload` | Upload bank transfer proof for SaaS subscription |
| `GET/POST` | `/portal/subscription`, `/portal/upgrade`, `/portal/cancel` | Customer Billing Portal actions |
| `GET/POST/PATCH` | `/admin/customers`, `/admin/plans`, `/admin/payments/:id/verify`, `/admin/subscriptions/:id/suspend`, `/admin/analytics/revenue` | SaaS Owner Super-Admin API |
