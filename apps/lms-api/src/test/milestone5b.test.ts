import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { BadRequestException, ForbiddenException, HttpException } from '@nestjs/common';
import { CommunicationService } from '../modules/communication/communication.service';
import { NotificationsService } from '../modules/communication/notifications.service';
import { isWithinQuietHours, renderBilingualTemplate } from '../modules/communication/notification-providers';

describe('Communication Safety, Rate Limits & Privacy Guards', () => {
  it('blocks student-to-student DMs by default and blocks parent from messaging unlinked teacher', async () => {
    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          tenant: { findUniqueOrThrow: vi.fn(async () => ({ id: 'ten-1', settingsJson: {} })) },
          user: {
            findMany: vi.fn(async () => [
              { id: 'stu-2', fullName: 'Bilal', userRoles: [{ role: { code: 'STUDENT' } }] },
            ]),
            findFirst: vi.fn(async () => ({ email: 'parent@example.com', phone: '+92300' })),
          },
          studentGuardian: { findMany: vi.fn(async () => [{ studentId: 'stu-1' }]) },
          enrollment: { findMany: vi.fn(async () => [{ sectionId: 'sec-1' }]) },
          courseOffering: { findMany: vi.fn(async () => [{ teacherId: 'teacher-linked' }]) },
        }),
      ),
    } as never;

    const comm = new CommunicationService(prismaMock, { record: vi.fn() } as never);

    await expect(
      comm.createThread(
        'ten-1',
        { userId: 'stu-1', tenantId: 'ten-1', email: 's1@edu.pk', roles: ['STUDENT'], permissions: [] },
        { type: 'DIRECT', participantUserIds: ['stu-2'] },
      ),
    ).rejects.toThrow(ForbiddenException);

    await expect(
      comm.createThread(
        'ten-1',
        { userId: 'par-1', tenantId: 'ten-1', email: 'parent@example.com', roles: ['PARENT_GUARDIAN'], permissions: [] },
        { type: 'DIRECT', participantUserIds: ['teacher-unlinked'] },
      ),
    ).rejects.toThrow(ForbiddenException);
  });

  it('enforces 30 DMs/min per-user rate limit and strips peer student IDs for student callers', async () => {
    let calls = 0;
    const redisMock = {
      incrWithExpiry: vi.fn(async () => {
        calls += 1;
        return calls;
      }),
      getRawClient: vi.fn(() => ({ publish: vi.fn() })),
    } as never;

    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          chatParticipant: {
            findFirst: vi.fn(async () => ({ id: 'cp-1', displayName: 'Ali Raza', roleCode: 'STUDENT' })),
          },
          chatMessage: {
            findMany: vi.fn(async () => [
              {
                id: 'm1',
                threadId: 'th-1',
                senderUserId: 'stu-peer-uuid',
                senderName: 'Zainab',
                senderRole: 'STUDENT',
                body: 'Question 4?',
                attachmentKey: null,
                createdAt: new Date(),
              },
            ]),
            create: vi.fn(async ({ data }: any) => ({ id: 'm-new', ...data })),
          },
          chatThread: { update: vi.fn() },
        }),
      ),
    } as never;

    const comm = new CommunicationService(prismaMock, { record: vi.fn() } as never, redisMock);
    const studentCtx = { userId: 'stu-1', tenantId: 'ten-1', email: 's1@edu.pk', roles: ['STUDENT'], permissions: [] };

    const msgs = await comm.listThreadMessages('ten-1', studentCtx, 'th-1');
    expect(msgs[0].senderUserId).toBe('student'); // Peer student ID masked

    calls = 30;
    await expect(comm.sendMessage('ten-1', studentCtx, 'th-1', { body: 'Spam burst' })).rejects.toThrow(HttpException);
  });
});

describe('Notifications: Critical Locks, Quiet Hours, Bilingual Templates, Idempotency & Quota', () => {
  it('locks critical categories, evaluates overnight quiet hours, and renders bilingual EN/UR templates', async () => {
    expect(isWithinQuietHours('23:30', '22:00', '07:00')).toBe(true);
    expect(isWithinQuietHours('06:45', '22:00', '07:00')).toBe(true);
    expect(isWithinQuietHours('14:00', '22:00', '07:00')).toBe(false);

    const renderedUr = renderBilingualTemplate(
      {
        titleEn: 'Alert: {{name}}',
        titleUr: 'الرٹ: {{name}}',
        bodyEn: 'Fee {{amount}}',
        bodyUr: 'فیس {{amount}}',
      },
      'ur',
      { name: 'علی', amount: 'PKR 18,500' },
    );
    expect(renderedUr).toEqual({ title: 'الرٹ: علی', body: 'فیس PKR 18,500' });

    const notifService = new NotificationsService({} as never, { record: vi.fn() } as never);
    await expect(
      notifService.updatePreferences('ten-1', 'u-1', {
        quietHoursEnabled: true,
        quietStart: '22:00',
        quietEnd: '07:00',
        categories: {
          OTP_SECURITY: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: false },
        } as never,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('enforces idempotency, tenant SMS/WhatsApp monthly quota, and 5 OTP SMS/hour rate limit', async () => {
    const store = new Map<string, any>();
    let usedCount = 4999;
    let otpCalls = 0;

    const redisMock = {
      incrWithExpiry: vi.fn(async () => {
        otpCalls += 1;
        return otpCalls;
      }),
      getRawClient: vi.fn(() => null),
    } as never;

    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          notification: {
            findUnique: vi.fn(async ({ where }: any) => store.get(where.tenantId_idempotencyKey.idempotencyKey) ?? null),
            create: vi.fn(async ({ data }: any) => {
              const created = { id: `n-${store.size + 1}`, ...data };
              store.set(data.idempotencyKey, created);
              return created;
            }),
          },
          notificationPreference: { findFirst: vi.fn(async () => null) },
          tenantMessageQuota: {
            upsert: vi.fn(async () => ({ id: 'q-1', monthlyLimit: 5000, usedCount })),
            update: vi.fn(async () => {
              usedCount += 1;
            }),
          },
        }),
      ),
    } as never;

    const svc = new NotificationsService(prismaMock, { record: vi.fn() } as never, redisMock);

    const first = await svc.dispatchNotification('ten-1', {
      userId: 'u-1',
      category: 'ABSENCE_ALERT',
      channel: 'SMS',
      title: 'Absent',
      body: 'Ali absent',
      idempotencyKey: 'abs-1',
    });
    expect(first.idempotentHit).toBe(false);
    expect(first.notification.status).toBe('QUEUED');
    expect(usedCount).toBe(5000);

    // Duplicate idempotencyKey must NOT re-send or exceed quota
    const dup = await svc.dispatchNotification('ten-1', {
      userId: 'u-1',
      category: 'ABSENCE_ALERT',
      channel: 'SMS',
      title: 'Absent',
      body: 'Ali absent',
      idempotencyKey: 'abs-1',
    });
    expect(dup.idempotentHit).toBe(true);

    // New key when quota exhausted -> FAILED with MESSAGE_QUOTA_EXCEEDED
    const overQuota = await svc.dispatchNotification('ten-1', {
      userId: 'u-1',
      category: 'ABSENCE_ALERT',
      channel: 'WHATSAPP',
      title: 'Absent 2',
      body: 'Bilal absent',
      idempotencyKey: 'abs-2',
    });
    expect(overQuota.notification.status).toBe('FAILED');
    expect(overQuota.notification.failureReason).toBe('MESSAGE_QUOTA_EXCEEDED');

    otpCalls = 5;
    await expect(svc.assertOtpSmsRateLimit('ten-1', '+923001234567')).rejects.toThrow(HttpException);
  });

  it('verifies FORCE ROW LEVEL SECURITY and lms_app grants exist on all Milestone 5B tables', () => {
    const sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0007_communication_notifications_rls/migration.sql'),
      'utf8',
    );
    for (const tbl of [
      'announcements',
      'announcement_acks',
      'chat_threads',
      'chat_participants',
      'chat_messages',
      'message_reports',
      'notifications',
      'notification_preferences',
      'notification_templates',
      'tenant_message_quotas',
    ]) {
      expect(sql).toContain(`'${tbl}'`);
    }
    expect(sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(sql).toContain('TO lms_app');
  });
});
