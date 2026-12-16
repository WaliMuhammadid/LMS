import crypto from 'node:crypto';
import { signHmacPayload, verifyHmacSignature } from '@lms/shared/server';
import { z } from 'zod';
import { PrismaClient } from './generated/billing-client';

export const demoLeadSchema = z.object({
  schoolName: z.string().trim().min(2).max(140),
  contactName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email(),
  message: z.string().trim().min(5).max(1000),
});

export const signupSchema = z.object({
  planCode: z.string().trim().min(2).max(40),
  billingCycle: z.enum(['MONTHLY', 'ANNUAL']).default('MONTHLY'),
  startTrial: z.boolean().default(true),
  institutionName: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(50)
    .regex(/^[a-z0-9-]+$/),
  academicMode: z.enum(['K12_SCHOOL', 'COLLEGE_UNIVERSITY', 'HYBRID']).default('K12_SCHOOL'),
  defaultLocale: z.enum(['en', 'ur']).default('en'),
  adminFullName: z.string().trim().min(2).max(120),
  adminEmail: z.string().trim().email(),
  adminPhone: z.string().trim().min(6).max(30).optional(),
  acceptedTerms: z.literal(true),
});

export const challanProofSchema = z.object({
  paymentId: z.string().uuid(),
  challanRefNo: z.string().trim().min(3).max(80),
  challanProofUrl: z.string().trim().min(5).max(255),
  paidAmountPaisa: z.number().int().positive().optional(),
});

export const paymentWebhookSchema = z.object({
  subscriptionId: z.string().uuid(),
  paymentId: z.string().uuid(),
  gatewayTxnId: z.string().trim().min(3).max(120),
  method: z.enum(['PAYFAST', 'JAZZCASH', 'EASYPAISA']),
  amountPaisa: z.number().int().positive(),
  status: z.enum(['PAID', 'FAILED']),
});

export interface ProvisionerTransport {
  postProvision(
    url: string,
    headers: Record<string, string>,
    rawBody: string,
  ): Promise<{ ok: boolean; status: number; tenantId?: string; portalUrl?: string; error?: string }>;
}

export class BillingService {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly transport: ProvisionerTransport = {
      async postProvision(url, headers, rawBody) {
        const res = await fetch(url, { method: 'POST', headers, body: rawBody });
        if (!res.ok) {
          return { ok: false, status: res.status, error: `HTTP ${res.status}` };
        }
        const json = (await res.json()) as { data?: { tenantId?: string; slug?: string } };
        return {
          ok: true,
          status: res.status,
          tenantId: json.data?.tenantId,
          portalUrl: json.data?.slug ? `https://${json.data.slug}.ilmcloud.pk` : undefined,
        };
      },
    },
  ) {}

  async listPlans() {
    const plans = await this.prisma.plan.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
    return plans.map((p) => ({
      ...p,
      maxStorageBytes: Number(p.maxStorageBytes),
    }));
  }

  async getBankChallanSettings() {
    const setting = await this.prisma.platformSetting.findUnique({
      where: { key: 'BANK_CHALLAN_DETAILS' },
    });
    return setting?.valueJson ?? null;
  }

  async checkSlugAvailable(slug: string) {
    const existing = await this.prisma.customerAccount.findUnique({ where: { slug } });
    return { slug, available: !existing };
  }

  async submitDemoLead(dto: z.infer<typeof demoLeadSchema>) {
    const lead = await this.prisma.demoLead.create({ data: dto });
    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'PUBLIC',
        action: 'DEMO_LEAD_CREATED',
        entityType: 'DemoLead',
        entityId: lead.id,
        payloadJson: { schoolName: dto.schoolName, email: dto.email },
      },
    });
    return lead;
  }

  async signup(dto: z.infer<typeof signupSchema>) {
    const plan = await this.prisma.plan.findUnique({ where: { code: dto.planCode } });
    if (!plan || !plan.isActive) {
      throw new Error('PLAN_NOT_FOUND');
    }

    const existingSlug = await this.prisma.customerAccount.findUnique({
      where: { slug: dto.slug },
    });
    if (existingSlug) {
      throw new Error('SLUG_ALREADY_TAKEN');
    }

    const customer = await this.prisma.customerAccount.create({
      data: {
        email: dto.adminEmail,
        fullName: dto.adminFullName,
        phone: dto.adminPhone ?? null,
        institutionName: dto.institutionName,
        slug: dto.slug,
        academicMode: dto.academicMode,
        defaultLocale: dto.defaultLocale,
      },
    });

    const now = new Date();
    const trialEndsAt = dto.startTrial
      ? new Date(now.getTime() + plan.trialDays * 24 * 60 * 60 * 1000)
      : null;

    const subscription = await this.prisma.subscription.create({
      data: {
        customerId: customer.id,
        planId: plan.id,
        status: dto.startTrial ? 'TRIALING' : 'PENDING_PAYMENT',
        billingCycle: dto.billingCycle,
        lockedPricePaisa:
          dto.billingCycle === 'ANNUAL' ? plan.annualPricePaisa : plan.monthlyPricePaisa,
        trialEndsAt,
        acceptedTermsAt: now,
      },
    });

    let payment = null;
    if (!dto.startTrial) {
      const amountPaisa =
        dto.billingCycle === 'ANNUAL' ? plan.annualPricePaisa : plan.monthlyPricePaisa;
      const referenceNo = `PAY-${now.getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      payment = await this.prisma.billingPayment.create({
        data: {
          subscriptionId: subscription.id,
          referenceNo,
          method: 'BANK_CHALLAN',
          amountPaisa,
          status: 'PENDING',
        },
      });
    }

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: customer.id,
        action: dto.startTrial ? 'TRIAL_SIGNUP_CREATED' : 'PAID_SIGNUP_CREATED',
        entityType: 'Subscription',
        entityId: subscription.id,
        payloadJson: {
          planCode: plan.code,
          billingCycle: dto.billingCycle,
          slug: dto.slug,
          referenceNo: payment?.referenceNo ?? null,
        },
      },
    });

    let provisioning = null;
    if (dto.startTrial) {
      provisioning = await this.provisionTenantForSubscription(subscription.id);
    }

    return {
      subscriptionId: subscription.id,
      status: subscription.status,
      trialEndsAt: subscription.trialEndsAt,
      payment,
      provisioning,
    };
  }

  async submitChallanProof(subscriptionId: string, dto: z.infer<typeof challanProofSchema>) {
    const payment = await this.prisma.billingPayment.findFirst({
      where: { id: dto.paymentId, subscriptionId },
    });
    if (!payment) {
      throw new Error('PAYMENT_NOT_FOUND');
    }

    // Challan upload moves status to PENDING_VERIFICATION; NEVER provisions automatically.
    const updatedPayment = await this.prisma.billingPayment.update({
      where: { id: payment.id },
      data: {
        method: 'BANK_CHALLAN',
        status: 'PENDING_VERIFICATION',
        challanRefNo: dto.challanRefNo,
        challanProofUrl: dto.challanProofUrl,
        ...(dto.paidAmountPaisa !== undefined ? { paidAmountPaisa: dto.paidAmountPaisa } : {}),
      },
    });

    await this.prisma.subscription.update({
      where: { id: subscriptionId },
      data: { status: 'PENDING_VERIFICATION' },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'CUSTOMER',
        actorId: subscriptionId,
        action: 'CHALLAN_PROOF_SUBMITTED',
        entityType: 'BillingPayment',
        entityId: payment.id,
        payloadJson: {
          referenceNo: payment.referenceNo,
          challanRefNo: dto.challanRefNo,
          status: 'PENDING_VERIFICATION',
        },
      },
    });

    return {
      payment: updatedPayment,
      subscriptionStatus: 'PENDING_VERIFICATION',
    };
  }

  async handlePaymentWebhook(params: {
    rawBody: string;
    timestamp: string;
    signature: string;
    payload: z.infer<typeof paymentWebhookSchema>;
  }) {
    const secret =
      process.env.BILLING_GATEWAY_WEBHOOK_SECRET ?? 'dev-sandbox-gateway-webhook-secret';
    const valid = verifyHmacSignature({
      secret,
      rawBody: params.rawBody,
      timestamp: params.timestamp,
      signature: params.signature,
    });
    if (!valid) {
      throw new Error('INVALID_WEBHOOK_SIGNATURE');
    }

    const existingByTxn = await this.prisma.billingPayment.findUnique({
      where: { gatewayTxnId: params.payload.gatewayTxnId },
    });
    if (existingByTxn && existingByTxn.status === 'PAID') {
      return { alreadyProcessed: true, paymentId: existingByTxn.id };
    }

    const payment = await this.prisma.billingPayment.findFirst({
      where: {
        id: params.payload.paymentId,
        subscriptionId: params.payload.subscriptionId,
      },
    });
    if (!payment) {
      throw new Error('PAYMENT_NOT_FOUND');
    }

    const now = new Date();
    const updated = await this.prisma.billingPayment.update({
      where: { id: payment.id },
      data: {
        method: params.payload.method,
        gatewayTxnId: params.payload.gatewayTxnId,
        status: params.payload.status,
        verifiedAt: params.payload.status === 'PAID' ? now : null,
      },
    });

    await this.prisma.billingAuditLog.create({
      data: {
        actorType: 'WEBHOOK',
        actorId: params.payload.method,
        action: `PAYMENT_WEBHOOK_${params.payload.status}`,
        entityType: 'BillingPayment',
        entityId: payment.id,
        payloadJson: {
          gatewayTxnId: params.payload.gatewayTxnId,
          amountPaisa: params.payload.amountPaisa,
        },
      },
    });

    if (params.payload.status === 'PAID') {
      await this.prisma.subscription.update({
        where: { id: params.payload.subscriptionId },
        data: {
          status: 'ACTIVE',
          currentPeriodEnd: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        },
      });
      const provisioning = await this.provisionTenantForSubscription(params.payload.subscriptionId);
      return { alreadyProcessed: false, payment: updated, provisioning };
    }

    return { alreadyProcessed: false, payment: updated };
  }

  /**
   * Idempotently provisions an LMS tenant via HMAC-signed POST /internal/v1/tenants/provision.
   * Safe to retry without creating duplicate tenants.
   */
  async provisionTenantForSubscription(subscriptionId: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
      include: { customer: true, plan: true, provisioningJob: true },
    });
    if (!sub) {
      throw new Error('SUBSCRIPTION_NOT_FOUND');
    }

    if (sub.provisioningJob?.status === 'SUCCEEDED') {
      return {
        status: 'SUCCEEDED',
        tenantId: sub.provisioningJob.tenantId,
        portalUrl: sub.provisioningJob.portalUrl,
      };
    }

    const job =
      sub.provisioningJob ??
      (await this.prisma.provisioningJob.create({
        data: {
          subscriptionId: sub.id,
          idempotencyKey: sub.id,
          status: 'PENDING',
        },
      }));

    const lmsInternalUrl = process.env.LMS_INTERNAL_API_URL ?? 'http://localhost:3001';
    const hmacSecret =
      process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';

    const payload = {
      subscriptionId: sub.id,
      institutionName: sub.customer.institutionName,
      slug: sub.customer.slug,
      academicMode: sub.customer.academicMode,
      defaultLocale: sub.customer.defaultLocale,
      currency: 'PKR',
      timezone: 'Asia/Karachi',
      admin: {
        fullName: sub.customer.fullName,
        email: sub.customer.email,
        ...(sub.customer.phone ? { phone: sub.customer.phone } : {}),
      },
      plan: {
        planCode: sub.plan.code,
        status: sub.status === 'TRIALING' ? 'TRIAL' : 'ACTIVE',
        maxStudents: sub.plan.maxStudents,
        maxTeachers: sub.plan.maxTeachers,
        maxStorageBytes: Number(sub.plan.maxStorageBytes),
        enabledModules: Array.isArray(sub.plan.enabledModules) ? sub.plan.enabledModules : [],
      },
    };

    const rawBody = JSON.stringify(payload);
    const { timestamp, signature } = signHmacPayload(hmacSecret, rawBody);

    try {
      const result = await this.transport.postProvision(
        `${lmsInternalUrl}/internal/v1/tenants/provision`,
        {
          'Content-Type': 'application/json',
          'X-Timestamp': timestamp,
          'X-Signature': signature,
          'Idempotency-Key': job.idempotencyKey,
        },
        rawBody,
      );

      if (!result.ok) {
        throw new Error(result.error ?? `LMS returned ${result.status}`);
      }

      const portalUrl = result.portalUrl ?? `https://${sub.customer.slug}.ilmcloud.pk`;
      const tenantId = result.tenantId ?? crypto.randomUUID();
      const now = new Date();

      await this.prisma.provisioningJob.update({
        where: { id: job.id },
        data: {
          status: 'SUCCEEDED',
          attempts: { increment: 1 },
          tenantId,
          portalUrl,
          lastError: null,
          completedAt: now,
        },
      });

      await this.prisma.subscription.update({
        where: { id: sub.id },
        data: { tenantId, portalUrl },
      });

      await this.prisma.billingAuditLog.create({
        data: {
          actorType: 'SYSTEM',
          action: 'TENANT_PROVISIONED',
          entityType: 'Subscription',
          entityId: sub.id,
          payloadJson: { tenantId, portalUrl, idempotencyKey: job.idempotencyKey },
        },
      });

      return { status: 'SUCCEEDED', tenantId, portalUrl };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Provisioning failed';
      const nextRetryAt = new Date(Date.now() + 60_000);
      await this.prisma.provisioningJob.update({
        where: { id: job.id },
        data: {
          status: 'RETRYING',
          attempts: { increment: 1 },
          lastError: message,
          nextRetryAt,
        },
      });

      await this.prisma.billingAuditLog.create({
        data: {
          actorType: 'SYSTEM',
          action: 'PROVISIONING_RETRY_SCHEDULED',
          entityType: 'ProvisioningJob',
          entityId: job.id,
          payloadJson: { error: message, nextRetryAt: nextRetryAt.toISOString() },
        },
      });

      return { status: 'RETRYING', lastError: message, nextRetryAt };
    }
  }

  async getCheckoutStatus(subscriptionId: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { id: subscriptionId },
      include: {
        plan: { select: { code: true, name: true, nameUr: true, trialDays: true } },
        customer: { select: { institutionName: true, slug: true, email: true } },
        payments: { orderBy: { createdAt: 'desc' }, take: 1 },
        provisioningJob: true,
      },
    });
    if (!sub) {
      throw new Error('SUBSCRIPTION_NOT_FOUND');
    }
    return sub;
  }
}
