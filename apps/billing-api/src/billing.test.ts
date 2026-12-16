import { signHmacPayload } from '@lms/shared/server';
import { describe, expect, it, vi } from 'vitest';
import { BillingService, signupSchema } from './billing.service';

describe('Billing API Part 7A Flows', () => {
  it('requires acceptedTerms=true and stores no LMS password on signup', () => {
    const rejected = signupSchema.safeParse({
      planCode: 'GROWTH',
      institutionName: 'Crescent Grammar',
      slug: 'crescent-grammar',
      adminFullName: 'Tariq Mahmood',
      adminEmail: 'tariq@crescent.edu.pk',
      acceptedTerms: false,
    });
    expect(rejected.success).toBe(false);
    expect('password' in signupSchema.shape).toBe(false);
  });

  it('provisions immediately on 14-day free trial and retries safely without duplicate tenants', async () => {
    const subId = '11111111-1111-1111-1111-111111111111';
    let jobState: {
      id: string;
      subscriptionId: string;
      idempotencyKey: string;
      status: string;
      attempts: number;
      tenantId: string | null;
      portalUrl: string | null;
    } | null = null;

    const mockPrisma = {
      plan: {
        findUnique: vi.fn(async () => ({
          id: 'plan-growth',
          code: 'GROWTH',
          name: 'Growth',
          trialDays: 14,
          monthlyPricePaisa: 2400000,
          annualPricePaisa: 24480000,
          maxStudents: 1000,
          maxTeachers: 80,
          maxStorageBytes: BigInt(25_000_000_000),
          enabledModules: ['LIBRARY'],
          isActive: true,
        })),
      },
      customerAccount: {
        findUnique: vi.fn(async () => null),
        create: vi.fn(async () => ({
          id: 'cust-1',
          institutionName: 'Crescent Grammar',
          slug: 'crescent-grammar',
          academicMode: 'K12_SCHOOL',
          defaultLocale: 'en',
          fullName: 'Tariq Mahmood',
          email: 'tariq@crescent.edu.pk',
          phone: null,
        })),
      },
      subscription: {
        create: vi.fn(async () => ({
          id: subId,
          status: 'TRIALING',
          trialEndsAt: new Date(Date.now() + 14 * 86400 * 1000),
        })),
        findUnique: vi.fn(async () => ({
          id: subId,
          status: 'TRIALING',
          customer: {
            institutionName: 'Crescent Grammar',
            slug: 'crescent-grammar',
            academicMode: 'K12_SCHOOL',
            defaultLocale: 'en',
            fullName: 'Tariq Mahmood',
            email: 'tariq@crescent.edu.pk',
            phone: null,
          },
          plan: {
            code: 'GROWTH',
            maxStudents: 1000,
            maxTeachers: 80,
            maxStorageBytes: BigInt(25_000_000_000),
            enabledModules: ['LIBRARY'],
          },
          provisioningJob: jobState,
        })),
        update: vi.fn(async () => undefined),
      },
      provisioningJob: {
        create: vi.fn(async () => {
          jobState = {
            id: 'job-1',
            subscriptionId: subId,
            idempotencyKey: subId,
            status: 'PENDING',
            attempts: 0,
            tenantId: null,
            portalUrl: null,
          };
          return jobState;
        }),
        update: vi.fn(async ({ data }: { data: Record<string, unknown> }) => {
          if (jobState) {
            jobState = {
              ...jobState,
              status: (data.status as string) ?? jobState.status,
              tenantId: (data.tenantId as string) ?? jobState.tenantId,
              portalUrl: (data.portalUrl as string) ?? jobState.portalUrl,
              attempts: jobState.attempts + 1,
            };
          }
          return jobState;
        }),
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const transportSpy = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 503, error: 'LMS temporarily down' })
      .mockResolvedValueOnce({
        ok: true,
        status: 201,
        tenantId: 'ten-999',
        portalUrl: 'https://crescent-grammar.ilmcloud.pk',
      });

    const service = new BillingService(mockPrisma as never, { postProvision: transportSpy });

    // First attempt fails transiently -> scheduled for retry
    const signupResult = await service.signup({
      planCode: 'GROWTH',
      billingCycle: 'MONTHLY',
      startTrial: true,
      institutionName: 'Crescent Grammar',
      slug: 'crescent-grammar',
      academicMode: 'K12_SCHOOL',
      defaultLocale: 'en',
      adminFullName: 'Tariq Mahmood',
      adminEmail: 'tariq@crescent.edu.pk',
      acceptedTerms: true,
    });
    expect(signupResult.provisioning?.status).toBe('RETRYING');

    // Retry succeeds with the same idempotencyKey
    const retryResult = await service.provisionTenantForSubscription(subId);
    expect(retryResult.status).toBe('SUCCEEDED');
    expect(retryResult.tenantId).toBe('ten-999');

    // Third call returns existing SUCCEEDED result without calling LMS again
    const thirdCall = await service.provisionTenantForSubscription(subId);
    expect(thirdCall.status).toBe('SUCCEEDED');
    expect(transportSpy).toHaveBeenCalledTimes(2);
  });

  it('keeps challan uploads PENDING_VERIFICATION without provisioning and verifies payment webhooks idempotently', async () => {
    const subId = '22222222-2222-2222-2222-222222222222';
    const payId = '33333333-3333-3333-3333-333333333333';
    let paymentStatus = 'PENDING';
    const transportSpy = vi.fn(async () => ({
      ok: true,
      status: 201,
      tenantId: 'ten-paid',
      portalUrl: 'https://paid.ilmcloud.pk',
    }));

    const mockPrisma = {
      billingPayment: {
        findFirst: vi.fn(async () => ({
          id: payId,
          subscriptionId: subId,
          referenceNo: 'PAY-2026-AABBCC',
          status: paymentStatus,
        })),
        findUnique: vi.fn(async () =>
          paymentStatus === 'PAID' ? { id: payId, status: 'PAID' } : null,
        ),
        update: vi.fn(async ({ data }: { data: { status: string } }) => {
          paymentStatus = data.status;
          return { id: payId, status: paymentStatus };
        }),
      },
      subscription: {
        update: vi.fn(async () => undefined),
        findUnique: vi.fn(async () => ({
          id: subId,
          status: 'ACTIVE',
          customer: {
            institutionName: 'Paid School',
            slug: 'paid',
            academicMode: 'K12_SCHOOL',
            defaultLocale: 'en',
            fullName: 'Admin',
            email: 'a@paid.pk',
            phone: null,
          },
          plan: {
            code: 'GROWTH',
            maxStudents: 1000,
            maxTeachers: 80,
            maxStorageBytes: BigInt(25_000_000_000),
            enabledModules: ['LIBRARY'],
          },
          provisioningJob: null,
        })),
      },
      provisioningJob: {
        create: vi.fn(async () => ({ id: 'job-2', idempotencyKey: subId, status: 'PENDING' })),
        update: vi.fn(async () => undefined),
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new BillingService(mockPrisma as never, { postProvision: transportSpy });

    // Bank challan proof does NOT provision
    const challanRes = await service.submitChallanProof(subId, {
      paymentId: payId,
      challanRefNo: 'TXN-9988',
      challanProofUrl: 'https://r2.example.com/challan.png',
    });
    expect(challanRes.subscriptionStatus).toBe('PENDING_VERIFICATION');
    expect(transportSpy).not.toHaveBeenCalled();

    // Signed online payment webhook provisions once, second identical webhook is idempotent
    const payload = {
      subscriptionId: subId,
      paymentId: payId,
      gatewayTxnId: 'PF-777111',
      method: 'PAYFAST' as const,
      amountPaisa: 2400000,
      status: 'PAID' as const,
    };
    const rawBody = JSON.stringify(payload);
    const { timestamp, signature } = signHmacPayload(
      'dev-sandbox-gateway-webhook-secret',
      rawBody,
    );

    const first = await service.handlePaymentWebhook({ rawBody, timestamp, signature, payload });
    expect(first.alreadyProcessed).toBe(false);
    expect(transportSpy).toHaveBeenCalledTimes(1);

    const second = await service.handlePaymentWebhook({ rawBody, timestamp, signature, payload });
    expect(second.alreadyProcessed).toBe(true);
    expect(transportSpy).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid webhook signatures with no state change or provisioning', async () => {
    const updateSpy = vi.fn();
    const transportSpy = vi.fn();
    const mockPrisma = {
      billingPayment: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: updateSpy,
      },
      subscription: { update: updateSpy },
      billingAuditLog: { create: vi.fn() },
    };

    const service = new BillingService(mockPrisma as never, { postProvision: transportSpy });
    const payload = {
      subscriptionId: '22222222-2222-2222-2222-222222222222',
      paymentId: '33333333-3333-3333-3333-333333333333',
      gatewayTxnId: 'PF-BAD-SIG',
      method: 'PAYFAST' as const,
      amountPaisa: 2400000,
      status: 'PAID' as const,
    };
    const rawBody = JSON.stringify(payload);

    await expect(
      service.handlePaymentWebhook({
        rawBody,
        timestamp: String(Math.floor(Date.now() / 1000)),
        signature: 'invalid-signature-hex',
        payload,
      }),
    ).rejects.toThrow('INVALID_WEBHOOK_SIGNATURE');

    expect(updateSpy).not.toHaveBeenCalled();
    expect(transportSpy).not.toHaveBeenCalled();
  });
});
