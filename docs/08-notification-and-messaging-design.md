# 08 — Notification & Messaging Design

## 1. Communication Subsystems

The LMS includes two complementary communication layers:
1. **Interactive Messaging & Collaboration (In-App + Real-Time):**
   - **Announcements:** Institutional, campus, department, class, or section broadcasts with attachments, pinned status, and scheduled publish time.
   - **Direct Messages (1:1) & Parent-Teacher Messaging:** Threaded chat between Staff, Teachers, Parents, and Students (governed by tenant messaging policy—e.g., disable student-to-student DMs by default).
   - **Group Chats:** Course/section channels or staff department channels moderated by assigned teachers/HODs.
   - **Course Discussion Forums:** Structured Q&A threads inside a Course Offering with "Mark as Official Answer" by the teacher.
2. **Multi-Channel Notification Engine:**
   - **In-App Bell & Real-Time Toast:** WebSocket (`Socket.io` with Redis adapter) + persistent `notifications` table.
   - **Email:** Transactional & digest via **Resend** or **AWS SES**.
   - **SMS:** **Twilio** + pluggable **Pakistani Local SMS Adapter** (e.g., Zong/Telenor/Jazz corporate SMS APIs for cost-effective local delivery).
   - **WhatsApp:** **Meta WhatsApp Business Cloud API** / Twilio WhatsApp for verified template alerts (absentee alerts, fee challan reminders, result published).
   - **Web/Mobile Push:** **Firebase Cloud Messaging (FCM)** for PWA/browser push notifications.

---

## 2. Event-Driven Notification Pipeline

```mermaid
flowchart LR
    EVT["LMS Domain Event\n(Absent, Fee Due, Grade Published)"] --> BUS["NestJS Event Emitter"]
    BUS --> QUEUE["BullMQ Queue\n(notifications-dispatch)"]
    QUEUE --> PREF["Check Tenant Config &\nUser Channel Preferences + Quiet Hours"]
    PREF --> INAPP["In-App DB + Socket.io"]
    PREF --> EMAIL["Email Worker\n(Resend / SES)"]
    PREF --> SMS["SMS Worker\n(Local PK / Twilio)"]
    PREF --> WA["WhatsApp Worker\n(Meta Cloud API)"]
    PREF --> PUSH["Push Worker (FCM)"]
```

---

## 3. Event-to-Channel Matrix

| Trigger Event | Recipients | Default Channels | Configurable? |
|---|---|---|---|
| **Tenant Admin Onboarding (`SET_PASSWORD`)** | New Institution Admin | Email (Mandatory) | No (System Critical) |
| **OTP / 2FA / Password Reset** | Requesting User | Email or SMS (per request) | No (Security) |
| **Student Marked Absent** | Linked Primary Parents | In-App + Push + SMS / WhatsApp | Yes (Tenant & Parent) |
| **Fee Invoice Generated / Overdue** | Student + Primary Parents | In-App + Email + SMS/WhatsApp | Yes |
| **Fee Payment Verified / Receipt** | Student + Parents | In-App + Email + WhatsApp | Yes |
| **Assignment Published / Due in 24h** | Enrolled Students | In-App + Push + Email | Yes |
| **Grade / Term Result Published** | Student + Parents | In-App + Push + Email | Yes |
| **Live Class Starting in 15 min** | Enrolled Students + Teacher | In-App + Push | Yes |
| **Direct / Parent-Teacher Message** | Recipient | In-App + Push (Email digest if offline >15m) | Yes |
| **Subscription Grace / Suspension** | Institution Admin | Email + In-App Banner | No (Billing Critical) |

---

## 4. Bilingual Templates (English & Urdu)

Templates are stored per tenant (seeded with platform defaults) supporting `{{variable}}` interpolation in both `en` and `ur`:
- **Example (`attendance.absent`):**
  - **EN:** `"Alert: {{studentName}} was marked ABSENT on {{date}} at {{institutionName}}. Contact school if this is an error."`
  - **UR:** `"اطلاع: {{studentName}} کو {{date}} کو {{institutionName}} میں غیر حاضر درج کیا گیا ہے۔ کسی غلطی کی صورت میں اسکول سے رابطہ کریں۔"`

---

## 5. Reliability, Quiet Hours, Rate Limits & Compliance

- **Retries & Dead-Letter Queue (DLQ):** BullMQ retries transient provider failures (`3` attempts, exponential backoff `10s -> 60s -> 5m`); failed jobs move to DLQ for admin inspection.
- **Quiet Hours:** Non-urgent notifications (assignments, forum replies, general announcements) respect tenant-configured quiet hours (e.g., `21:00–07:00` local time), queuing until morning. Security/OTP and urgent absence alerts bypass quiet hours.
- **Messaging Moderation & Safety:**
  - Parents and Teachers can mute/report abusive messages; Institution Admin can export chat logs for safeguarding investigations.
  - Rate-limiting: Max 30 DMs/minute per user; max 5 OTP SMS requests per phone per hour.
  - Unsubscribe / Opt-out flags respected for promotional/non-critical channels while keeping mandatory safety/billing notices intact.
