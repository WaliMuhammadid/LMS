# 06 — User Flows & Role-Permission Matrix (RBAC)

## 1. End-to-End Key User Flows

### 1.1 SaaS Onboarding Flow (Website -> Payment -> LMS Provisioning -> Admin Login)
```mermaid
sequenceDiagram
    actor Director as School Director
    participant Web as Marketing Website
    participant GW as Payment Gateway (PayFast/JazzCash/EasyPaisa)
    participant LMS as LMS Provisioning API
    participant Mail as Email Service (Resend/SES)

    Director->>Web: Select Plan, enter school name & slug, checkout
    alt Online Gateway
        Web->>GW: Initiate Payment
        GW-->>Web: Signed IPN / Webhook (PAID)
    else Bank Transfer / Challan
        Director->>Web: Upload Bank Slip
        Note over Web: SaaS Super-Admin verifies slip -> PAID
    end
    Web->>LMS: POST /internal/v1/tenants/provision (HMAC signed)
    LMS->>LMS: Create Tenant, Entitlements, Default Roles & Admin User
    LMS-->>Web: 201 Created (tenantId, lmsLoginUrl)
    LMS->>Mail: Send "Set Your Password" + LMS URL email
    Director->>LMS: Click link -> Set Password -> Enable 2FA (optional) -> Dashboard
```

### 1.2 Assignment & Grading Lifecycle
```mermaid
flowchart LR
    A["Teacher creates assignment\n(due date, late policy, rubric)"] --> B["Published -> Notification\nto Students & Parents"]
    B --> C["Student submits file/text\n(auto-tagged ON_TIME or LATE)"]
    C --> D["Teacher reviews & grades\nwith feedback"]
    D --> E{"Resubmission\nrequested?"}
    E -- Yes --> C
    E -- No --> F["Gradebook updated &\nStudent/Parent notified"]
```

### 1.3 Fee Invoice & Payment Reconciliation Flow
```mermaid
flowchart TD
    A["Accountant generates monthly/term\nfee invoices (bulk or single)"] --> B["Parent notified via\nSMS / WhatsApp / Push / Email"]
    B --> C{"Parent Payment\nChoice"}
    C -- "Online (PayFast/JazzCash/EasyPaisa)" --> D["Gateway Webhook verifies\n& auto-marks PAID"]
    C -- "Bank Challan Upload" --> E["Accountant verifies slip\n(Approve / Reject)"]
    C -- "Cash at Counter" --> F["Accountant records\ncash receipt"]
    D --> G["Numbered PDF Receipt\ngenerated & sent"]
    E -- Approved --> G
    F --> G
```

### 1.4 Daily Attendance & Absentee Alert Flow
1. Teacher opens **Today's Class Attendance** -> clicks **Mark All Present** -> taps 2 absent students -> clicks **Save Attendance**.
2. LMS records `ABSENT` rows in `attendance_records` and enqueues `attendance.absent` jobs in BullMQ.
3. Worker dispatches Urdu/English SMS/WhatsApp/Push alert to linked Parents within 10 seconds.

---

## 2. Granular Role-Permission Matrix (RBAC)

**Legend:**
- `F` = Full Access (Create, Read, Update, Delete, Export)
- `S` = Scoped Access (own Campus / Department / Assigned Courses / Own Children / Self)
- `R` = Read / View Only (including PDF download of own items)
- `A` = Approve / Verify Action
- `—` = No Access

### 2.1 LMS Application RBAC Matrix (10 Roles)

| Module / Resource | Super Admin | Inst. Admin | Principal / Dean | HOD | Teacher | Student | Parent / Guardian | Accountant | Librarian | Staff |
|---|---|---|---|---|---|---|---|---|---|---|
| **Tenant Branding & Settings** | F | F | R | — | — | — | — | — | — | — |
| **Billing / Plan Usage View** | F | R | R | — | — | — | — | R | — | — |
| **Roles & Permissions** | F | F | R | — | — | — | — | — | — | — |
| **Audit Logs & Backups** | F | F | R | — | — | — | — | — | — | — |
| **Academic Structure & Timetable** | F | F | F | S | R (own) | R (own) | R (child) | — | — | R |
| **Admissions & SIS Profiles** | F | F | F | S (dept) | R (assigned) | R (self) | R (child) | R (billing info) | R (basic) | — |
| **Student Promotion & Transfer** | F | F | F / A | S | — | — | — | — | — | — |
| **Courses & Lessons** | F | F | R | S (dept) | F (assigned) | R (enrolled) | R (child) | — | — | — |
| **Assignments & Submissions** | F | F | R | S (dept) | F (assigned) | S (submit) | R (child) | — | — | — |
| **Quizzes & Question Bank** | F | F | R | S (dept) | F (assigned) | S (attempt) | R (results) | — | — | — |
| **Gradebook & Report Cards** | F | F | F / A | S (moderate) | F (assigned) | R (self) | R (child) | — | — | — |
| **Attendance (Mark / View)** | F | F | F | S (dept) | F (assigned) | R (self) | R (child) | — | — | R (self) |
| **Leave Requests (Student)** | F | F / A | A | A | A (homeroom) | S (apply) | S (apply) | — | — | — |
| **Online Classes (Live + Rec)** | F | F | R | S | F (assigned) | R (join) | — | — | — | — |
| **Announcements** | F | F | F | S (dept) | S (class) | R | R | S (fee notices) | S (library) | R |
| **Direct & Parent-Teacher Chat** | F | F | S | S | S (students/parents) | S (teachers) | S (teachers) | S (billing) | — | S |
| **Discussion Forums** | F | F | R | S | F (assigned) | S (post) | — | — | — | — |
| **Fee Structures & Invoices** | F | F | R | — | — | R (self) | R (child) | F | — | — |
| **Fee Payments & Challan Verify** | F | F | R | — | — | S (pay/upload) | S (pay/upload) | F / A | — | — |
| **Staff / HR & Leave Approval** | F | F | F / A | S (dept) | S (own leave) | — | — | R | S (own leave) | S (own leave) |
| **Payroll Basics & Payslips** | F | F | R | — | R (own slip) | — | — | F | R (own slip) | R (own slip) |
| **Analytics & At-Risk Dashboard** | F | F | F | S (dept) | S (class) | S (self) | S (child) | S (finance) | — | — |
| **Reports & CSV Import/Export** | F | F | F | S | S (grades/att) | — | — | F (finance) | S (library) | — |
| **Library** *(Optional)* | F | F | R | R | S (borrow) | S (borrow) | — | R (fines) | F | S (borrow) |
| **Transport** *(Optional)* | F | F | R | — | R | R (own route) | R (child route) | R (fees) | — | S (assigned) |
| **Hostel** *(Optional)* | F | F | R | — | — | R (own room) | R (child room) | R (fees) | — | S (warden) |

### 2.2 Marketing & Subscription Website RBAC
| Capability | SaaS Super-Admin (Owner) | SaaS Finance / Support | Customer Billing Owner | Public Visitor |
|---|---|---|---|---|
| Browse Landing, Features, Pricing | F | F | F | F |
| Signup & Checkout | — | — | F | F |
| View Own Invoices, Usage, Upgrade/Cancel | — | — | F (own sub) | — |
| Manage Plans, Quotas, Feature Flags | F | R | — | — |
| Verify Manual Bank Challans | F | A | — | — |
| Suspend / Reactivate / Extend Grace | F | S | — | — |
| View Revenue / MRR / Churn Analytics | F | R | — | — |

---

## 3. Scope Enforcement Rules in Code

1. **Tenant Guard:** Verifies `jwt.tenantId === resolvedHostTenantId` (except `SUPER_ADMIN` using an explicitly logged support session).
2. **Entitlement Guard:** `@RequireModule('LIBRARY')` checks `tenant_entitlements.enabled_modules`; returns `403 MODULE_NOT_IN_PLAN` if disabled.
3. **RBAC Permission Guard:** `@RequirePermission('gradebook', 'UPDATE')` checks role + tenant overrides.
4. **Record Scope Guard:** Ensures a `TEACHER` can only grade `course_offering_id` they are assigned to, a `HOD` only sees their `department_id`, and a `PARENT_GUARDIAN` only queries `student_id` linked in `student_guardians`.
