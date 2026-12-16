import crypto from 'node:crypto';
import { signHmacPayload, verifyHmacSignature } from '@lms/shared/server';
import { z } from 'zod';
import type { BillingService } from './billing.service';
import { PrismaClient } from './generated/billing-client';

export const customerOtpRequestSchema = z.object({
  email: z.string().trim().email(),
});

export const customerOtpVerifySchema = z.object({
  email: z.string().trim().email(),
  otpCode: z.string().trim().regex(/^\d{6}$/),
});

export const superAdminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

export const superAdminVerify2faSchema = z.object({
  challengeToken: z.string().min(10),
  totpCode: z.string().trim().regex(/^\d{6}$/),
});

export const superAdminCompleteSetupSchema = z.object({
  challengeToken: z.string().min(10),
  newPassword: z.string().min(12).max(128),
  totpCode: z.string().trim().regex(/^\d{6}$/),
});

export const customerChangePlanSchema = z.object({
  planCode: z.string().trim().min(2).max(40),
  billingCycle: z.enum(['MONTHLY', 'ANNUAL']).optional(),
});

export const superAdminChallanReviewSchema = z.object({
  decision: z.enum(['APPROVED', 'REJECTED']),
  reason: z.string().trim().min(3).max(300),
});

export const superAdminLifecycleSchema = z.object({
  action: z.enum(['SUSPEND', 'REACTIVATE', 'EXTEND_GRACE', 'CHANGE_PLAN']),
  planCode: z.string().trim().min(2).max(40).optional(),
  graceDays: z.number().int().min(1).max(30).optional(),
  reason: z.string().trim().min(3).max(300),
});

export const superAdminPlanUpdateSchema = z.object({
  monthlyPricePaisa: z.number().int().min(0),
  annualPricePaisa: z.number().int().min(0),
  maxStudents: z.number().int().positive(),
  maxTeachers: z.number().int().positive(),
  maxStorageBytes: z.number().int().positive(),
  trialDays: z.number().int().min(0).max(90),
  enabledModules: z.array(z.string()),
  applyToExistingSubscriptions: z.boolean().default(false),
  reason: z.string().trim().min(3).max(300),
});

export const lmsUsageWebhookSchema = z.object({
  event: z.literal('tenant.usage.reported'),
  data: z.object({
    tenantId: z.string().uuid(),
    subscriptionId: z.string().uuid(),
    studentsCount: z.number().int().min(0),
    teachersCount: z.number().int().min(0),
    storageBytes: z.number().int().min(0),
    enabledModules: z.array(z.string()).default([]),
    optionalModuleUsage: z.record(z.number().int().min(0)).default({}),
  }),
});

export interface LmsSyncTransport {
  postInternal(url: string, headers: Record<string, string>, rawBody: string, method?: 'POST' | 'PUT'): Promise<{ ok: boolean; status: number }>;
}

function getBillingAuthSecret(): string {
  return process.env.BILLING_AUTH_SECRET ?? 'dev-billing-portal-auth-secret-32b';
}

export function signBillingToken(payload: Record<string, unknown>): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getBillingAuthSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyBillingToken<T extends { exp: number }>(token: string): T | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', getBillingAuthSecret()).update(encoded).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as T;
  if (Date.now() > parsed.exp) return null;
  return parsed;
}

function hashScryptPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyScryptPassword(password: string, stored: string): boolean {
  const [salt, hashHex] = stored.split(':');
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(derived, 'hex'), Buffer.from(hashHex, 'hex'));
}

function generateBase32Secret(numBytes = 20): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const buf = crypto.randomBytes(numBytes);
  let bits = '';
  for (const byte of buf) {
    bits += byte.toString(2).padStart(8, '0');
  }
  let out = '';
  for (let i = 0; i + 5 <= bits.length; i += 5) {
    out += alphabet[Number.parseInt(bits.slice(i, i + 5), 2)];
  }
  return out;
}

function base32ToBuffer(base32: string): Buffer {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const cleaned = base32.replace(/=+$/, '').toUpperCase();
  let bits = '';
  for (const c of cleaned) {
    const val = alphabet.indexOf(c);
    if (val >= 0) bits += val.toString(2).padStart(5, '0');
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(Number.parseInt(bits.slice(i, i + 8), 2));
  }
  return Buffer.from(bytes);
}

export function generateTotpCode(secretBase32: string, stepOffset = 0): string {
  const key = base32ToBuffer(secretBase32);
  const counter = Math.floor(Date.now() / 1000 / 30) + stepOffset;
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(counter));
  const hmac = crypto.createHmac('sha1', key).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code = ((hmac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000).toString().padStart(6, '0');
  return code;
}

export function verifyTotpCode(secretBase32: string, code: string): boolean {
  for (const offset of [-1, 0, 1]) {
    if (generateTotpCode(secretBase32, offset) === code) {
      return true;
    }
  }
  return false;
}

export class PortalAdminService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly billingService: BillingService,
    private readonly lmsTransport: LmsSyncTransport = {
      async postInternal(url, headers, rawBody, method = 'POST') {
        const res = await fetch(url, { method, headers, body: rawBody });
        return { ok: res.ok, status: res.status };
      },
    },
  ) {}

  private async callLmsInternal(path: string, body: Record<string, unknown>, method: 'POST' | 'PUT' = 'POST') {
    const lmsInternalUrl = process.env.LMS_INTERNAL_API_URL ?? 'http://localhost:3001';
    const hmacSecret = process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';
    const rawBody = JSON.stringify(body);
    const { timestamp, signature } = signHmacPayload(hmacSecret, rawBody);
    return this.lmsTransport.postInternal(
      `${lmsInternalUrl}${path}`,
      {
        'Content-Type': 'application/json',
        'X-Timestamp': timestamp,
        'X-Signature': signature,
      },
      rawBody,
      method,
    );
  }

  // ---------------------------------------------------------------------------
  // Passwordless Customer Billing Portal Auth (max 5/email/hr, 10-min expiry)
  // ---------------------------------------------------------------------------
  async requestCustomerOtp(email: string) {
    const normalized = email.toLowerCase();
    const customer = await this.prisma.customerAccount.findFirst({
      where: { email: normalized },
    });
    if (!customer) {
      throw new Error('CUSTOMER_NOT_FOUND');
    }

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentCount = await this.prisma.billingOtpChallenge.count({
      where: { email: normalized, createdAt: { gte: oneHourAgo } },
    });
    if (recentCount >= 5) {
      throw new Error('OTP_RATE_LIMIT_EXCEEDED');
    }

    const otpCode = String(crypto.randomInt(100000, 999999));
    const otpHash = crypto.createHash('sha256').update(otpCode).digest('hex');
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await this.prisma.billingOtpChallenge.create({
      data: { email: normalized, otpHash, expiresAt },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customer.id,
        action: 'CUSTOMER_OTP_REQUESTED',
        entityType: 'CustomerAccount',
        entityId: customer.id,
        payloadJson: { email: normalized, expiresAt: expiresAt.toISOString() },
      },
    });

    return {
      sent: true,
      expiresAt,
      ...(process.env.NODE_ENV !== 'production' ? { devOtpCode: otpCode } : {}),
    };
  }

  async verifyCustomerOtp(email: string, otpCode: string) {
    const normalized = email.toLowerCase();
    const customer = await this.prisma.customerAccount.findFirst({
      where: { email: normalized },
    });
    if (!customer) {
      throw new Error('CUSTOMER_NOT_FOUND');
    }

    const challenge = await this.prisma.billingOtpChallenge.findFirst({
      where: { email: normalized, consumedAt: null },
      orderBy: { createdAt: 'desc' },
    });
    if (!challenge) {
      throw new Error('OTP_INVALID');
    }
    if (new Date() > challenge.expiresAt) {
      throw new Error('OTP_EXPIRED');
    }

    const candidateHash = crypto.createHash('sha256').update(otpCode).digest('hex');
    if (candidateHash !== challenge.otpHash) {
      throw new Error('OTP_INVALID');
    }

    await this.prisma.billingOtpChallenge.update({
      where: { id: challenge.id },
      data: { consumedAt: new Date() },
    });

    const accessToken = signBillingToken({
      kind: 'CUSTOMER',
      customerId: customer.id,
      email: customer.email,
      exp: Date.now() + 12 * 60 * 60 * 1000,
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customer.id,
        action: 'CUSTOMER_PORTAL_LOGIN',
        entityType: 'CustomerAccount',
        entityId: customer.id,
        payloadJson: { email: normalized },
      },
    });

    return { accessToken, customer };
  }

  // ---------------------------------------------------------------------------
  // Customer Portal (Strict Record-Scope Guard on customerId)
  // ---------------------------------------------------------------------------
  async getCustomerPortalOverview(customerId: string) {
    const subscription = await this.prisma.subscription.findFirst({
      where: { customerId },
      include: {
        customer: true,
        plan: true,
        payments: { orderBy: { createdAt: 'desc' } },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!subscription) {
      throw new Error('SUBSCRIPTION_NOT_FOUND');
    }

    const usage = subscription.tenantId
      ? await this.prisma.tenantUsageSnapshot.findUnique({
          where: { tenantId: subscription.tenantId },
        })
      : null;

    return {
      subscription: {
        ...subscription,
        plan: {
          ...subscription.plan,
          maxStorageBytes: Number(subscription.plan.maxStorageBytes),
        },
      },
      usage: usage ? { ...usage, storageBytes: Number(usage.storageBytes) } : null,
    };
  }

  async getCustomerInvoiceById(customerId: string, paymentId: string) {
    const payment = await this.prisma.billingPayment.findUnique({
      where: { id: paymentId },
      include: { subscription: true },
    });
    if (!payment || payment.subscription.customerId !== customerId) {
      throw new Error('CUSTOMER_ACCESS_DENIED');
    }
    return payment;
  }

  async customerChangePlan(
    customerId: string,
    subscriptionId: string,
    dto: z.infer<typeof customerChangePlanSchema>,
  ) {
    const sub = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
    });
    if (!sub || sub.customerId !== customerId) {
      throw new Error('CUSTOMER_ACCESS_DENIED');
    }

    const plan = await this.prisma.plan.findUnique({ where: { code: dto.planCode } });
    if (!plan || !plan.isActive) {
      throw new Error('PLAN_NOT_FOUND');
    }

    const cycle = dto.billingCycle ?? sub.billingCycle;
    const lockedPricePaisa =
      cycle === 'ANNUAL' ? plan.annualPricePaisa : plan.monthlyPricePaisa;

    const updated = await this.prisma.subscription.update({
      where: { id: sub.id },
      data: { planId: plan.id, billingCycle: cycle, lockedPricePaisa },
    });

    if (sub.tenantId) {
      await this.callLmsInternal(
        `/internal/v1/tenants/${sub.tenantId}/entitlements`,
        {
          planCode: plan.code,
          maxStudents: plan.maxStudents,
          maxTeachers: plan.maxTeachers,
          maxStorageBytes: Number(plan.maxStorageBytes),
          enabledModules: Array.isArray(plan.enabledModules) ? plan.enabledModules : [],
        },
        'PUT',
      );
    }

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customerId,
        action: 'CUSTOMER_PLAN_CHANGED',
        entityType: 'Subscription',
        entityId: sub.id,
        payloadJson: { planCode: plan.code, billingCycle: cycle, lockedPricePaisa },
      },
    });

    return updated;
  }

  async customerCancelSubscription(customerId: string, subscriptionId: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
    });
    if (!sub || sub.customerId !== customerId) {
      throw new Error('CUSTOMER_ACCESS_DENIED');
    }

    const now = new Date();
    const retentionEnd = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
    const updated = await this.prisma.subscription.update({
      where: { id: sub.id },
      data: {
        cancelAtPeriodEnd: true,
        dataRetentionEndsAt: retentionEnd,
      },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customerId,
        action: 'SUBSCRIPTION_CANCEL_SCHEDULED',
        entityType: 'Subscription',
        entityId: sub.id,
        payloadJson: { cancelAtPeriodEnd: true, dataRetentionEndsAt: retentionEnd.toISOString() },
      },
    });

    return updated;
  }

  async customerReactivateSubscription(customerId: string, subscriptionId: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
    });
    if (!sub || sub.customerId !== customerId) {
      throw new Error('CUSTOMER_ACCESS_DENIED');
    }

    const updated = await this.prisma.subscription.update({
      where: { id: sub.id },
      data: {
        cancelAtPeriodEnd: false,
        dataRetentionEndsAt: null,
        status: sub.status === 'CANCELLED' || sub.status === 'SUSPENDED' ? 'ACTIVE' : sub.status,
      },
    });

    if (sub.tenantId) {
      await this.callLmsInternal(`/internal/v1/tenants/${sub.tenantId}/lifecycle`, {
        action: 'REACTIVATE',
        reason: 'Customer reactivated subscription from billing portal',
      });
    }

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customerId,
        action: 'SUBSCRIPTION_REACTIVATED',
        entityType: 'Subscription',
        entityId: sub.id,
        payloadJson: { status: updated.status },
      },
    });

    return updated;
  }

  // ---------------------------------------------------------------------------
  // LMS Daily Usage Webhook Receiver
  // ---------------------------------------------------------------------------
  async ingestLmsUsageWebhook(params: {
    rawBody: string;
    timestamp: string;
    signature: string;
    payload: z.infer<typeof lmsUsageWebhookSchema>;
  }) {
    const secret = process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';
    const valid = verifyHmacSignature({
      secret,
      rawBody: params.rawBody,
      timestamp: params.timestamp,
      signature: params.signature,
    });
    if (!valid) {
      throw new Error('INVALID_WEBHOOK_SIGNATURE');
    }

    const d = params.payload.data;
    const snap = await this.prisma.tenantUsageSnapshot.upsert({
      where: { tenantId: d.tenantId },
      update: {
        subscriptionId: d.subscriptionId,
        studentsCount: d.studentsCount,
        teachersCount: d.teachersCount,
        storageBytes: BigInt(d.storageBytes),
        enabledModules: d.enabledModules,
        optionalModuleUsage: d.optionalModuleUsage,
        reportedAt: new Date(),
      },
      create: {
        tenantId: d.tenantId,
        subscriptionId: d.subscriptionId,
        studentsCount: d.studentsCount,
        teachersCount: d.teachersCount,
        storageBytes: BigInt(d.storageBytes),
        enabledModules: d.enabledModules,
        optionalModuleUsage: d.optionalModuleUsage,
      },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'LMS_WEBHOOK',
        actorId: d.tenantId,
        action: 'LMS_USAGE_SYNCED',
        entityType: 'TenantUsageSnapshot',
        entityId: snap.id,
        payloadJson: { studentsCount: d.studentsCount, teachersCount: d.teachersCount },
      },
    });

    return { ...snap, storageBytes: Number(snap.storageBytes) };
  }

  // ---------------------------------------------------------------------------
  // Super-Admin Auth (Password + Mandatory 2FA, separate from CustomerAccount)
  // ---------------------------------------------------------------------------
  async superAdminLogin(email: string, password: string) {
    const admin = await this.prisma.superAdminUser.findUnique({
      where: { email: email.toLowerCase() },
    });
    if (!admin || !admin.isActive || !verifyScryptPassword(password, admin.passwordHash)) {
      throw new Error('INVALID_ADMIN_CREDENTIALS');
    }

    if (admin.mustChangePassword || !admin.totpEnabled || !admin.totpSecret) {
      const pendingTotpSecret = generateBase32Secret();
      const challengeToken = signBillingToken({
        kind: 'ADMIN_SETUP_CHALLENGE',
        adminId: admin.id,
        email: admin.email,
        pendingTotpSecret,
        exp: Date.now() + 10 * 60 * 1000,
      });
      const otpauthUri = `otpauth://totp/IlmCloud%20SuperAdmin:${encodeURIComponent(admin.email)}?secret=${pendingTotpSecret}&issuer=IlmCloud`;

      return {
        requires2fa: false,
        requiresSetup: true,
        challengeToken,
        totpSetup: {
          secret: pendingTotpSecret,
          otpauthUri,
        },
      };
    }

    const challengeToken = signBillingToken({
      kind: 'ADMIN_2FA_CHALLENGE',
      adminId: admin.id,
      email: admin.email,
      exp: Date.now() + 5 * 60 * 1000,
    });

    return { requires2fa: true, requiresSetup: false, challengeToken };
  }

  async superAdminCompleteFirstLoginSetup(
    challengeToken: string,
    newPassword: string,
    totpCode: string,
  ) {
    const parsed = verifyBillingToken<{
      kind: string;
      adminId: string;
      email: string;
      pendingTotpSecret: string;
      exp: number;
    }>(challengeToken);
    if (!parsed || parsed.kind !== 'ADMIN_SETUP_CHALLENGE' || !parsed.pendingTotpSecret) {
      throw new Error('INVALID_SETUP_CHALLENGE');
    }

    const admin = await this.prisma.superAdminUser.findUnique({ where: { id: parsed.adminId } });
    if (!admin || !admin.isActive) {
      throw new Error('INVALID_SETUP_CHALLENGE');
    }

    if (newPassword.length < 12 || verifyScryptPassword(newPassword, admin.passwordHash)) {
      throw new Error('NEW_PASSWORD_MUST_DIFFER');
    }

    if (!verifyTotpCode(parsed.pendingTotpSecret, totpCode)) {
      throw new Error('INVALID_TOTP_CODE');
    }

    await this.prisma.superAdminUser.update({
      where: { id: admin.id },
      data: {
        passwordHash: hashScryptPassword(newPassword),
        totpSecret: parsed.pendingTotpSecret,
        totpEnabled: true,
        mustChangePassword: false,
      },
    });

    const accessToken = signBillingToken({
      kind: 'SUPER_ADMIN',
      adminId: admin.id,
      email: admin.email,
      exp: Date.now() + 8 * 60 * 60 * 1000,
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'SUPER_ADMIN',
        actorId: admin.id,
        action: 'SUPER_ADMIN_FIRST_LOGIN_SETUP',
        entityType: 'SuperAdminUser',
        entityId: admin.id,
        payloadJson: { email: admin.email },
      },
    });

    return {
      accessToken,
      admin: { id: admin.id, email: admin.email, fullName: admin.fullName },
    };
  }

  async superAdminVerify2fa(challengeToken: string, totpCode: string) {
    const parsed = verifyBillingToken<{ kind: string; adminId: string; email: string; exp: number }>(
      challengeToken,
    );
    if (!parsed || parsed.kind !== 'ADMIN_2FA_CHALLENGE') {
      throw new Error('INVALID_2FA_CHALLENGE');
    }

    const admin = await this.prisma.superAdminUser.findUnique({ where: { id: parsed.adminId } });
    if (
      !admin ||
      !admin.isActive ||
      admin.mustChangePassword ||
      !admin.totpEnabled ||
      !admin.totpSecret ||
      !verifyTotpCode(admin.totpSecret, totpCode)
    ) {
      throw new Error('INVALID_TOTP_CODE');
    }

    const accessToken = signBillingToken({
      kind: 'SUPER_ADMIN',
      adminId: admin.id,
      email: admin.email,
      exp: Date.now() + 8 * 60 * 60 * 1000,
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'SUPER_ADMIN',
        actorId: admin.id,
        action: 'SUPER_ADMIN_LOGIN',
        entityType: 'SuperAdminUser',
        entityId: admin.id,
        payloadJson: { email: admin.email },
      },
    });

    return {
      accessToken,
      admin: { id: admin.id, email: admin.email, fullName: admin.fullName },
    };
  }

  // ---------------------------------------------------------------------------
  // Super-Admin Console Operations (all require reason + audit-logged)
  // ---------------------------------------------------------------------------
  async getSuperAdminOverview() {
    const [subscriptions, pendingChallansCount] = await Promise.all([
      this.prisma.subscription.findMany({ include: { plan: true } }),
      this.prisma.billingPayment.count({ where: { status: 'PENDING_VERIFICATION' } }),
    ]);

    let mrrPaisa = 0;
    let activeCount = 0;
    let trialingCount = 0;
    let cancelledOrSuspendedCount = 0;

    for (const s of subscriptions) {
      if (s.status === 'ACTIVE') {
        activeCount += 1;
        const base = s.lockedPricePaisa ?? s.plan.monthlyPricePaisa;
        mrrPaisa += s.billingCycle === 'ANNUAL' ? Math.round(base / 12) : base;
      } else if (s.status === 'TRIALING') {
        trialingCount += 1;
      } else if (s.status === 'CANCELLED' || s.status === 'SUSPENDED') {
        cancelledOrSuspendedCount += 1;
      }
    }

    const totalBase = activeCount + cancelledOrSuspendedCount;
    const churnRatePct =
      totalBase > 0 ? Number(((cancelledOrSuspendedCount / totalBase) * 100).toFixed(1)) : 0;

    return {
      mrrPaisa,
      activeCount,
      trialingCount,
      pendingChallansCount,
      churnRatePct,
      totalSubscriptions: subscriptions.length,
    };
  }

  async listAdminCustomers() {
    const subs = await this.prisma.subscription.findMany({
      include: { customer: true, plan: true, provisioningJob: true },
      orderBy: { createdAt: 'desc' },
    });
    const snapshots = await this.prisma.tenantUsageSnapshot.findMany();
    const snapMap = new Map(snapshots.map((s) => [s.tenantId, s]));

    return subs.map((s) => {
      const snap = s.tenantId ? snapMap.get(s.tenantId) : undefined;
      return {
        ...s,
        plan: { ...s.plan, maxStorageBytes: Number(s.plan.maxStorageBytes) },
        usage: snap ? { ...snap, storageBytes: Number(snap.storageBytes) } : null,
      };
    });
  }

  async listPendingChallans() {
    return this.prisma.billingPayment.findMany({
      where: { status: 'PENDING_VERIFICATION' },
      include: {
        subscription: {
          include: {
            customer: { select: { institutionName: true, slug: true, email: true } },
            plan: { select: { code: true, name: true } },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async reviewChallan(
    adminId: string,
    paymentId: string,
    dto: z.infer<typeof superAdminChallanReviewSchema>,
  ) {
    const payment = await this.prisma.billingPayment.findUnique({ where: { id: paymentId } });
    if (!payment) throw new Error('PAYMENT_NOT_FOUND');
    if (payment.status !== 'PENDING_VERIFICATION') {
      throw new Error('CHALLAN_ALREADY_REVIEWED');
    }

    if (dto.decision === 'APPROVED') {
      if (
        payment.paidAmountPaisa === null ||
        payment.paidAmountPaisa !== payment.amountPaisa
      ) {
        throw new Error('CHALLAN_AMOUNT_MISMATCH');
      }

      const now = new Date();
      await this.prisma.billingPayment.update({
        where: { id: paymentId },
        data: {
          status: 'PAID',
          verifiedAt: now,
          reviewedByAdminId: adminId,
          reviewReason: dto.reason,
        },
      });
      await this.prisma.subscription.update({
        where: { id: payment.subscriptionId },
        data: {
          status: 'ACTIVE',
          currentPeriodEnd: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        },
      });

      const provisioning = await this.billingService.provisionTenantForSubscription(
        payment.subscriptionId,
      );

      await this.prisma.billingAuditLog.create({
        data: {
          actorType: 'SUPER_ADMIN',
          actorId: adminId,
          action: 'ADMIN_CHALLAN_APPROVED',
          entityType: 'BillingPayment',
          entityId: paymentId,
          payloadJson: {
            referenceNo: payment.referenceNo,
            amountPaisa: payment.amountPaisa,
            paidAmountPaisa: payment.paidAmountPaisa,
            reason: dto.reason,
          },
        },
      });

      return { status: 'PAID', provisioning };
    }

    await this.prisma.billingPayment.update({
      where: { id: paymentId },
      data: {
        status: 'REJECTED',
        reviewedByAdminId: adminId,
        reviewReason: dto.reason,
      },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'SUPER_ADMIN',
        actorId: adminId,
        action: 'ADMIN_CHALLAN_REJECTED',
        entityType: 'BillingPayment',
        entityId: paymentId,
        payloadJson: { referenceNo: payment.referenceNo, reason: dto.reason },
      },
    });

    return { status: 'REJECTED' };
  }

  async updateSubscriptionLifecycle(
    adminId: string,
    subscriptionId: string,
    dto: z.infer<typeof superAdminLifecycleSchema>,
  ) {
    const sub = await this.prisma.subscription.findUnique({ where: { id: subscriptionId } });
    if (!sub) throw new Error('SUBSCRIPTION_NOT_FOUND');

    let nextStatus = sub.status;
    let graceEndsAt = sub.graceEndsAt;
    let planId = sub.planId;
    let lockedPricePaisa = sub.lockedPricePaisa;

    if (dto.action === 'SUSPEND') {
      nextStatus = 'SUSPENDED';
    } else if (dto.action === 'REACTIVATE') {
      nextStatus = 'ACTIVE';
    } else if (dto.action === 'EXTEND_GRACE') {
      nextStatus = 'GRACE_PERIOD';
      graceEndsAt = new Date(Date.now() + (dto.graceDays ?? 7) * 24 * 60 * 60 * 1000);
    } else if (dto.action === 'CHANGE_PLAN') {
      const plan = await this.prisma.plan.findUnique({ where: { code: dto.planCode ?? '' } });
      if (!plan) throw new Error('PLAN_NOT_FOUND');
      planId = plan.id;
      lockedPricePaisa =
        sub.billingCycle === 'ANNUAL' ? plan.annualPricePaisa : plan.monthlyPricePaisa;
      if (sub.tenantId) {
        await this.callLmsInternal(
          `/internal/v1/tenants/${sub.tenantId}/entitlements`,
          {
            planCode: plan.code,
            maxStudents: plan.maxStudents,
            maxTeachers: plan.maxTeachers,
            maxStorageBytes: Number(plan.maxStorageBytes),
            enabledModules: Array.isArray(plan.enabledModules) ? plan.enabledModules : [],
          },
          'PUT',
        );
      }
    }

    const updated = await this.prisma.subscription.update({
      where: { id: subscriptionId },
      data: { status: nextStatus, graceEndsAt, planId, lockedPricePaisa },
    });

    if (sub.tenantId && (dto.action === 'SUSPEND' || dto.action === 'REACTIVATE')) {
      await this.callLmsInternal(`/internal/v1/tenants/${sub.tenantId}/lifecycle`, {
        action: dto.action,
        reason: dto.reason,
      });
    }

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'SUPER_ADMIN',
        actorId: adminId,
        action: `ADMIN_SUBSCRIPTION_${dto.action}`,
        entityType: 'Subscription',
        entityId: subscriptionId,
        payloadJson: { nextStatus, reason: dto.reason, planCode: dto.planCode ?? null },
      },
    });

    return updated;
  }

  async updatePlan(
    adminId: string,
    planCode: string,
    dto: z.infer<typeof superAdminPlanUpdateSchema>,
  ) {
    const plan = await this.prisma.plan.findUnique({ where: { code: planCode } });
    if (!plan) throw new Error('PLAN_NOT_FOUND');

    const affectedSubscribersCount = await this.prisma.subscription.count({
      where: { planId: plan.id, status: { in: ['ACTIVE', 'TRIALING', 'GRACE_PERIOD'] } },
    });

    const updatedPlan = await this.prisma.plan.update({
      where: { id: plan.id },
      data: {
        monthlyPricePaisa: dto.monthlyPricePaisa,
        annualPricePaisa: dto.annualPricePaisa,
        maxStudents: dto.maxStudents,
        maxTeachers: dto.maxTeachers,
        maxStorageBytes: BigInt(dto.maxStorageBytes),
        trialDays: dto.trialDays,
        enabledModules: dto.enabledModules,
      },
    });

    // Requirement #4: Do NOT change existing subscriptions' prices unless explicitly chosen
    if (dto.applyToExistingSubscriptions) {
      await this.prisma.subscription.updateMany({
        where: { planId: plan.id, billingCycle: 'MONTHLY' },
        data: { lockedPricePaisa: dto.monthlyPricePaisa },
      });
      await this.prisma.subscription.updateMany({
        where: { planId: plan.id, billingCycle: 'ANNUAL' },
        data: { lockedPricePaisa: dto.annualPricePaisa },
      });
    }

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'SUPER_ADMIN',
        actorId: adminId,
        action: 'ADMIN_PLAN_UPDATED',
        entityType: 'Plan',
        entityId: plan.id,
        payloadJson: {
          planCode,
          monthlyPricePaisa: dto.monthlyPricePaisa,
          applyToExistingSubscriptions: dto.applyToExistingSubscriptions,
          affectedSubscribersCount,
          reason: dto.reason,
        },
      },
    });

    return {
      plan: { ...updatedPlan, maxStorageBytes: Number(updatedPlan.maxStorageBytes) },
      affectedSubscribersCount,
      appliedToExistingPrices: dto.applyToExistingSubscriptions,
    };
  }
}
