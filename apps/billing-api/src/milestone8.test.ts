import crypto from 'node:crypto';
import { signHmacPayload } from '@lms/shared/server';
import { describe, expect, it, vi } from 'vitest';
import { BillingService } from './billing.service';
import { PortalAdminService, generateTotpCode } from './portal-admin.service';

describe('Milestone 8 Customer Portal & Super-Admin Console', () => {
  it('enforces customer OTP rate limit (max 5/email/hr) and 10-minute expiry', async () => {
    let otpCount = 5;
    const mockPrisma = {
      customerAccount: {
        findFirst: vi.fn(async () => ({ id: 'cust-1', email: 'owner@school.pk' })),
      },
      billingOtpChallenge: {
        count: vi.fn(async () => otpCount),
        create: vi.fn(async () => undefined),
        findFirst: vi.fn(async () => ({
          id: 'otp-1',
          otpHash: crypto.createHash('sha256').update('123456').digest('hex'),
          expiresAt: new Date(Date.now() - 1000), // expired
          consumedAt: null,
        })),
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);

    await expect(service.requestCustomerOtp('owner@school.pk')).rejects.toThrow(
      'OTP_RATE_LIMIT_EXCEEDED',
    );

    otpCount = 0;
    const req = await service.requestCustomerOtp('owner@school.pk');
    expect(req.sent).toBe(true);

    await expect(service.verifyCustomerOtp('owner@school.pk', '123456')).rejects.toThrow(
      'OTP_EXPIRED',
    );
  });

  it('enforces strict customer record-scope guard on invoices and subscriptions', async () => {
    const mockPrisma = {
      billingPayment: {
        findUnique: vi.fn(async () => ({
          id: 'pay-b',
          subscription: { customerId: 'cust-b' },
        })),
      },
      subscription: {
        findUnique: vi.fn(async () => ({ id: 'sub-b', customerId: 'cust-b' })),
      },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);

    await expect(service.getCustomerInvoiceById('cust-a', 'pay-b')).rejects.toThrow(
      'CUSTOMER_ACCESS_DENIED',
    );
    await expect(service.customerCancelSubscription('cust-a', 'sub-b')).rejects.toThrow(
      'CUSTOMER_ACCESS_DENIED',
    );
    await expect(
      service.customerChangePlan('cust-a', 'sub-b', { planCode: 'GROWTH' }),
    ).rejects.toThrow('CUSTOMER_ACCESS_DENIED');
  });

  it('requires password + mandatory 2FA for Super-Admin login', async () => {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync('AdminSecret#2026', salt, 64).toString('hex');
    const totpSecret = 'JBSWY3DPEHPK3PXP';

    const mockPrisma = {
      superAdminUser: {
        findUnique: vi.fn(async () => ({
          id: 'adm-1',
          email: 'superadmin@ilmcloud.pk',
          fullName: 'Super Admin',
          passwordHash: `${salt}:${hash}`,
          totpSecret,
          totpEnabled: true,
          mustChangePassword: false,
          isActive: true,
        })),
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);
    const loginRes = await service.superAdminLogin('superadmin@ilmcloud.pk', 'AdminSecret#2026');
    expect(loginRes.requires2fa).toBe(true);

    await expect(
      service.superAdminVerify2fa(loginRes.challengeToken, '000000'),
    ).rejects.toThrow('INVALID_TOTP_CODE');

    const validCode = generateTotpCode(totpSecret);
    const verified = await service.superAdminVerify2fa(loginRes.challengeToken, validCode);
    expect(verified.accessToken).toBeTruthy();
  });

  it('forces password change and 2FA enrollment on Super-Admin first login', async () => {
    const salt = crypto.randomBytes(16).toString('hex');
    const oneTimePassword = 'OneTimeSetup#2026';
    const hash = crypto.scryptSync(oneTimePassword, salt, 64).toString('hex');
    const updateSpy = vi.fn(async () => undefined);

    const mockPrisma = {
      superAdminUser: {
        findUnique: vi.fn(async () => ({
          id: 'adm-setup-1',
          email: 'owner@example.edu.pk',
          fullName: 'Initial Super Admin',
          passwordHash: `${salt}:${hash}`,
          totpSecret: null,
          totpEnabled: false,
          mustChangePassword: true,
          isActive: true,
        })),
        update: updateSpy,
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);
    const loginRes = await service.superAdminLogin('owner@example.edu.pk', oneTimePassword);
    expect(loginRes.requiresSetup).toBe(true);
    expect(loginRes.requires2fa).toBe(false);
    expect(loginRes.totpSetup?.secret).toBeTruthy();

    const enrolledSecret = loginRes.totpSetup!.secret;
    const validCode = generateTotpCode(enrolledSecret);

    // Reusing the one-time setup password must fail
    await expect(
      service.superAdminCompleteFirstLoginSetup(loginRes.challengeToken, oneTimePassword, validCode),
    ).rejects.toThrow('NEW_PASSWORD_MUST_DIFFER');

    // Invalid TOTP must fail
    await expect(
      service.superAdminCompleteFirstLoginSetup(loginRes.challengeToken, 'BrandNewSecret#2026', '000000'),
    ).rejects.toThrow('INVALID_TOTP_CODE');

    // Valid new password + valid TOTP completes setup
    const setupRes = await service.superAdminCompleteFirstLoginSetup(
      loginRes.challengeToken,
      'BrandNewSecret#2026',
      validCode,
    );
    expect(setupRes.accessToken).toBeTruthy();
    expect(updateSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'adm-setup-1' },
        data: expect.objectContaining({
          totpSecret: enrolledSecret,
          totpEnabled: true,
          mustChangePassword: false,
        }),
      }),
    );
  });

  it('blocks challan approval on amount mismatch and preserves existing subscription prices on plan edit', async () => {
    const subUpdateManySpy = vi.fn(async () => ({ count: 0 }));
    const mockPrisma = {
      billingPayment: {
        findUnique: vi.fn(async () => ({
          id: 'pay-1',
          subscriptionId: 'sub-1',
          referenceNo: 'PAY-2026-001',
          amountPaisa: 2400000,
          paidAmountPaisa: 1200000, // mismatch!
          status: 'PENDING_VERIFICATION',
        })),
      },
      plan: {
        findUnique: vi.fn(async () => ({ id: 'plan-growth', code: 'GROWTH' })),
        update: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
          id: 'plan-growth',
          code: 'GROWTH',
          ...data,
        })),
      },
      subscription: {
        count: vi.fn(async () => 12),
        updateMany: subUpdateManySpy,
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);

    await expect(
      service.reviewChallan('adm-1', 'pay-1', {
        decision: 'APPROVED',
        reason: 'Trying to approve mismatched challan',
      }),
    ).rejects.toThrow('CHALLAN_AMOUNT_MISMATCH');

    const planRes = await service.updatePlan('adm-1', 'GROWTH', {
      monthlyPricePaisa: 2600000,
      annualPricePaisa: 26520000,
      maxStudents: 1000,
      maxTeachers: 80,
      maxStorageBytes: 25_000_000_000,
      trialDays: 14,
      enabledModules: ['LIBRARY'],
      applyToExistingSubscriptions: false,
      reason: 'Annual pricing adjustment for new signups',
    });

    expect(planRes.affectedSubscribersCount).toBe(12);
    expect(planRes.appliedToExistingPrices).toBe(false);
    expect(subUpdateManySpy).not.toHaveBeenCalled();
  });

  it('computes real MRR & churn from billing_db and ingests signed LMS usage webhooks', async () => {
    const mockPrisma = {
      subscription: {
        findMany: vi.fn(async () => [
          { status: 'ACTIVE', billingCycle: 'MONTHLY', lockedPricePaisa: 2400000, plan: { monthlyPricePaisa: 2400000 } },
          { status: 'ACTIVE', billingCycle: 'MONTHLY', lockedPricePaisa: 1200000, plan: { monthlyPricePaisa: 1200000 } },
          { status: 'TRIALING', billingCycle: 'MONTHLY', lockedPricePaisa: 2400000, plan: { monthlyPricePaisa: 2400000 } },
          { status: 'CANCELLED', billingCycle: 'MONTHLY', lockedPricePaisa: 1200000, plan: { monthlyPricePaisa: 1200000 } },
        ]),
      },
      billingPayment: { count: vi.fn(async () => 2) },
      tenantUsageSnapshot: {
        upsert: vi.fn(async ({ create }: { create: Record<string, unknown> }) => ({
          id: 'snap-1',
          ...create,
          reportedAt: new Date(),
        })),
      },
      billingAuditLog: { create: vi.fn(async () => undefined) },
    };

    const service = new PortalAdminService(mockPrisma as never, {} as BillingService);
    const overview = await service.getSuperAdminOverview();
    expect(overview.mrrPaisa).toBe(3600000);
    expect(overview.activeCount).toBe(2);
    expect(overview.trialingCount).toBe(1);
    expect(overview.pendingChallansCount).toBe(2);
    expect(overview.churnRatePct).toBe(33.3);

    const webhookPayload = {
      event: 'tenant.usage.reported' as const,
      data: {
        tenantId: '11111111-1111-1111-1111-111111111111',
        subscriptionId: '22222222-2222-2222-2222-222222222222',
        studentsCount: 840,
        teachersCount: 64,
        storageBytes: 14_200_000_000,
        enabledModules: ['LIBRARY'],
        optionalModuleUsage: { LIBRARY: 42 },
      },
    };
    const rawBody = JSON.stringify(webhookPayload);
    const { timestamp, signature } = signHmacPayload(
      'dev-hmac-secret-lms-website-shared',
      rawBody,
    );
    const snap = await service.ingestLmsUsageWebhook({
      rawBody,
      timestamp,
      signature,
      payload: webhookPayload,
    });
    expect(snap.studentsCount).toBe(840);
  });
});
