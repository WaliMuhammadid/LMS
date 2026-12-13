# 10 — Subscription & Billing Design

## 1. SaaS Plans, Limits & Feature Entitlements

*(All prices and quotas are database-driven in `billing_db.plans` and editable in the Website Super-Admin Panel. Suggested launch tiers below:)*

| Feature / Quota | **Starter** (Small School) | **Growth** (Standard School/College) | **Campus Pro** (Multi-Campus / Univ) | **Enterprise** (Custom Network) |
|---|---|---|---|---|
| **Indicative Monthly Price (PKR)** | PKR 15,000 / mo | PKR 35,000 / mo | PKR 75,000 / mo | Custom Quote |
| **Annual Billing Discount** | 2 months free | 2 months free | 2 months free | Custom |
| **Trial Period** | 14 Days Free | 14 Days Free | 14 Days Free | Guided Pilot |
| **Max Active Students** | 300 | 1,200 | 4,000 | Unlimited / Custom |
| **Max Teachers** | 25 | 100 | 350 | Unlimited / Custom |
| **Cloud Storage (R2)** | 20 GB | 100 GB | 500 GB | 2 TB+ |
| **Campuses** | 1 | 3 | 10 | Unlimited |
| **Core LMS, SIS, Fees, EN/UR RTL** | Included | Included | Included | Included |
| **Custom Domain (`lms.school.edu.pk`)** | — | Included | Included | Included |
| **Live Classes (Jitsi / Meet / Zoom)** | Jitsi Only | Jitsi + Meet + Zoom | All + Recording Archive | All + Dedicated |
| **SMS & WhatsApp Alerts** | Pay-as-you-go add-on | 2,000 msgs/mo + add-on | 10,000 msgs/mo + add-on | Custom Volume |
| **Optional Module: Library** | Add-on | Included | Included | Included |
| **Optional Module: Transport** | — | Add-on | Included | Included |
| **Optional Module: Hostel** | — | Add-on | Included | Included |
| **Enterprise SSO (OIDC / SAML 2.0)** | — | — | Included | Included |

---

## 2. Pluggable Payment Gateway Architecture

Both **System 2 (SaaS Subscriptions)** and **System 1 (Student Fee Payments)** implement a shared **`PaymentGatewayAdapter`** TypeScript interface so new gateways plug in without touching billing or invoice domain logic:

```typescript
export interface PaymentGatewayAdapter {
  readonly code: 'PAYFAST' | 'JAZZCASH' | 'EASYPAISA' | 'BANK_CHALLAN' | 'STRIPE' | 'PADDLE';
  initiatePayment(input: InitiatePaymentInput): Promise<PaymentRedirectOrToken>;
  verifyWebhook(headers: Record<string, string>, rawBody: Buffer): Promise<VerifiedPaymentEvent>;
  queryStatus(gatewayTxId: string): Promise<GatewayTxStatus>;
}
```

### Phase 1 Launch Gateways (Pakistan-First)
1. **PayFast (Pakistan):** Hosted checkout / bank account & card payments (Visa/Mastercard/UnionPay/Raast-enabled banks) with signed IPN callback.
2. **JazzCash:** Mobile Wallet MPIN / OTC / Card gateway via Merchant API + integrity hash (`pp_SecureHash`).
3. **EasyPaisa:** Mobile Account / OTC token checkout + signed status callback.
4. **Bank Transfer / Challan Upload (Manual Verification):**
   - Generates printable Challan / IBFT instructions with unique Invoice Reference Number.
   - Customer/Parent uploads receipt image/PDF + bank transaction ID.
   - Enters Verification Queue (**Website Super-Admin** for SaaS; **LMS Accountant** for student fees) with `Approve` / `Reject (with reason)`.
5. **Future International Extension:** `StripeAdapter` and `PaddleAdapter` drop straight into the adapter registry when onboarding international schools.

---

## 3. Subscription Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> TRIALING : Signup (14-day trial)
    [*] --> PENDING_PAYMENT : Paid Signup (Bank Challan)
    [*] --> ACTIVE : Paid Signup (Online Gateway)

    TRIALING --> ACTIVE : First Payment Succeeded
    TRIALING --> SUSPENDED : Trial Expired (Unpaid)

    PENDING_PAYMENT --> ACTIVE : Admin Approves Bank Challan
    PENDING_PAYMENT --> CANCELLED : Challan Rejected / Abandoned

    ACTIVE --> ACTIVE : Renewal Paid / Plan Upgrade or Downgrade
    ACTIVE --> PAST_DUE : Renewal Due / Gateway Retry

    PAST_DUE --> ACTIVE : Payment Received
    PAST_DUE --> GRACE_PERIOD : Grace Window Begins (7 Days)

    GRACE_PERIOD --> ACTIVE : Payment Received
    GRACE_PERIOD --> SUSPENDED : Grace Window Expired

    SUSPENDED --> ACTIVE : Overdue Invoice Settled (Reactivate)
    ACTIVE --> CANCELLED : Customer Cancels (at period end)
    SUSPENDED --> CANCELLED : Auto-archived after 60 days
```

---

## 4. Lifecycle Rules & Automated LMS Enforcement

| Event | Website (`billing_db`) Action | Sync Call to LMS | LMS Automatic Behavior |
|---|---|---|---|
| **Signup / Trial / Payment Confirmed** | Create `subscription` -> `ACTIVE`/`TRIALING` | `POST /internal/v1/tenants/provision` | Creates tenant, roles, entitlements, admin user; emails "Set Password" link |
| **Upgrade Plan** | Prorated invoice settled -> update `plan_id` | `PUT /internal/v1/tenants/:id/entitlements` | Immediately unlocks higher quotas & newly enabled modules (`LIBRARY`, `TRANSPORT`, `HOSTEL`) |
| **Downgrade Plan** | Applied at next billing cycle (unless immediate) | `PUT /internal/v1/tenants/:id/entitlements` | Existing records preserved; blocks **new** additions if usage > new quota; locks removed modules cleanly |
| **Renewal Due / Past Due** | Invoice status `OPEN` -> `OVERDUE`, send dunning emails | `POST /internal/v1/tenants/:id/lifecycle` (`GRACE_PERIOD`) | Full LMS access continues for **7-day Grace Period** + dismissible admin renewal banner |
| **Grace Period Expired / Admin Suspend** | `subscription.status = SUSPENDED` | `POST /internal/v1/tenants/:id/lifecycle` (`SUSPENDED`) | Student/Teacher/Parent logins blocked with clean suspension notice; Admin gets Billing Portal link & archive export access |
| **Reactivation** | Invoice marked `PAID` -> `ACTIVE` | `POST /internal/v1/tenants/:id/lifecycle` (`ACTIVE`) | Instant restoration of full LMS access within seconds |
| **Cancellation** | `cancel_at_period_end = true` -> `CANCELLED` at cycle end | `POST /internal/v1/tenants/:id/lifecycle` (`CANCELLED`) | Data retained 90 days in cold archive for export before scheduled deletion |

---

## 5. LMS Usage Reporting to Website

A daily NestJS cron/BullMQ job computes `(current_students, current_teachers, current_storage_bytes)` per tenant and sends a signed `tenant.usage.reported` webhook to the Website so customers see accurate quota meters inside their **Customer Billing Portal**.
