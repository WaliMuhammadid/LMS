import { BadRequestException, HttpException, HttpStatus, Injectable, Optional } from '@nestjs/common';
import { Queue } from 'bullmq';
import {
  CRITICAL_NOTIFICATION_CATEGORIES,
  type NotificationCategoryValue,
  type NotificationChannelValue,
  type UpdateNotificationPreferencesDto,
  type UpsertNotificationTemplateDto,
} from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';
import { isWithinQuietHours } from './notification-providers';

const OTP_SMS_RATE_LIMIT_PER_HOUR = 5;
const CRITICAL_SET = new Set<string>(CRITICAL_NOTIFICATION_CATEGORIES);

const DEFAULT_MATRIX: Record<NotificationCategoryValue, Record<NotificationChannelValue, boolean>> = {
  OTP_SECURITY: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
  ABSENCE_ALERT: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
  FEE_BILLING: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
  ASSIGNMENT_GRADE: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
  DIRECT_MESSAGE: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
  ANNOUNCEMENT: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
};

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    @Optional() private readonly redis?: RedisService,
  ) {}

  /**
   * Enforces 5 OTP SMS per phone number per hour rate limit in Redis.
   */
  async assertOtpSmsRateLimit(tenantId: string, phone: string): Promise<void> {
    if (!this.redis) return;
    const key = `rl:otp_sms:${tenantId}:${phone}`;
    const count = await this.redis.incrWithExpiry(key, 3600);
    if (count > OTP_SMS_RATE_LIMIT_PER_HOUR) {
      throw new HttpException(
        {
          code: 'OTP_RATE_LIMIT_EXCEEDED',
          message: `OTP SMS limit exceeded (${OTP_SMS_RATE_LIMIT_PER_HOUR} per phone per hour).`,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  /**
   * Dispatches a notification idempotently, respecting quiet hours and tenant SMS/WhatsApp monthly quota.
   */
  async dispatchNotification(
    tenantId: string,
    input: {
      userId: string;
      category: NotificationCategoryValue;
      channel: NotificationChannelValue;
      title: string;
      body: string;
      idempotencyKey: string;
      recipient?: string;
      nowHHMM?: string;
    },
  ) {
    const outcome = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.notification.findUnique({
        where: { tenantId_idempotencyKey: { tenantId, idempotencyKey: input.idempotencyKey } },
      });
      if (existing) {
        return { idempotentHit: true, notification: existing };
      }

      const isCritical = CRITICAL_SET.has(input.category);
      const pref = await tx.notificationPreference.findFirst({
        where: { tenantId, userId: input.userId },
      });

      const currentHHMM = input.nowHHMM ?? new Date().toISOString().slice(11, 16);
      const quietActive =
        !isCritical &&
        Boolean(pref?.quietHoursEnabled) &&
        (input.channel === 'SMS' || input.channel === 'WHATSAPP' || input.channel === 'PUSH') &&
        isWithinQuietHours(currentHHMM, pref!.quietStart, pref!.quietEnd);

      // Cost control: enforce tenant plan monthly SMS/WhatsApp quota.
      if (input.channel === 'SMS' || input.channel === 'WHATSAPP') {
        const monthKey = new Date().toISOString().slice(0, 7);
        const quota = await tx.tenantMessageQuota.upsert({
          where: { tenantId_monthKey: { tenantId, monthKey } },
          update: {},
          create: { tenantId, monthKey, monthlyLimit: 5000, usedCount: 0 },
        });

        if (quota.usedCount >= quota.monthlyLimit) {
          const failed = await tx.notification.create({
            data: {
              tenantId,
              userId: input.userId,
              category: input.category,
              channel: input.channel,
              title: input.title,
              body: input.body,
              status: 'FAILED',
              idempotencyKey: input.idempotencyKey,
              failureReason: 'MESSAGE_QUOTA_EXCEEDED',
            },
          });
          return { idempotentHit: false, notification: failed };
        }

        await tx.tenantMessageQuota.update({
          where: { id: quota.id },
          data: { usedCount: { increment: 1 } },
        });
      }

      const created = await tx.notification.create({
        data: {
          tenantId,
          userId: input.userId,
          category: input.category,
          channel: input.channel,
          title: input.title,
          body: input.body,
          status: input.channel === 'IN_APP' ? 'SENT' : 'QUEUED',
          idempotencyKey: input.idempotencyKey,
          ...(input.channel === 'IN_APP' ? { sentAt: new Date() } : {}),
          ...(quietActive ? { scheduledFor: new Date(Date.now() + 60 * 60 * 1000) } : {}),
        },
      });

      return { idempotentHit: false, notification: created };
    });

    const rawConn = this.redis?.getRawClient();
    if (!outcome.idempotentHit && outcome.notification.status === 'QUEUED' && rawConn) {
      try {
        const queue = new Queue('lms-notifications-dispatch', { connection: rawConn as never });
        await queue.add(
          'deliver-notification',
          {
            tenantId,
            notificationId: outcome.notification.id,
            channel: input.channel,
            recipient: input.recipient ?? input.userId,
            title: input.title,
            body: input.body,
          },
          {
            jobId: `notif-${tenantId}-${input.idempotencyKey}`,
            attempts: 3,
            backoff: { type: 'exponential', delay: 2000 },
            removeOnComplete: true,
          },
        );
        await queue.close();
      } catch {
        // Non-blocking if Redis queue is offline in unit tests.
      }
    }

    return outcome;
  }

  async listNotifications(tenantId: string, userId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.notification.findMany({
        where: { tenantId, userId },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),
    );
  }

  async markAllRead(tenantId: string, userId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.notification.updateMany({
        where: { tenantId, userId, readAt: null },
        data: { status: 'READ', readAt: new Date() },
      }),
    );
  }

  async getPreferences(tenantId: string, userId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const pref = await tx.notificationPreference.findFirst({ where: { tenantId, userId } });
      return (
        pref ?? {
          tenantId,
          userId,
          quietHoursEnabled: true,
          quietStart: '22:00',
          quietEnd: '07:00',
          matrixJson: DEFAULT_MATRIX,
        }
      );
    });
  }

  /**
   * Updates user notification channel preferences while enforcing that critical categories
   * (OTP_SECURITY, ABSENCE_ALERT, FEE_BILLING) cannot be disabled.
   */
  async updatePreferences(tenantId: string, userId: string, dto: UpdateNotificationPreferencesDto) {
    for (const criticalCat of CRITICAL_NOTIFICATION_CATEGORIES) {
      const cfg = dto.categories[criticalCat];
      if (cfg && (!cfg.IN_APP || !cfg.EMAIL || !cfg.SMS)) {
        throw new BadRequestException({
          code: 'CRITICAL_NOTIFICATION_LOCKED',
          message: `${criticalCat} is a required notification category and cannot be turned off.`,
        });
      }
    }

    return this.prisma.withTenant(tenantId, (tx) =>
      tx.notificationPreference.upsert({
        where: { tenantId_userId: { tenantId, userId } },
        update: {
          quietHoursEnabled: dto.quietHoursEnabled,
          quietStart: dto.quietStart,
          quietEnd: dto.quietEnd,
          matrixJson: dto.categories,
        },
        create: {
          tenantId,
          userId,
          quietHoursEnabled: dto.quietHoursEnabled,
          quietStart: dto.quietStart,
          quietEnd: dto.quietEnd,
          matrixJson: dto.categories,
        },
      }),
    );
  }

  async listTemplates(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.notificationTemplate.findMany({ where: { tenantId }, orderBy: { code: 'asc' } }),
    );
  }

  async upsertTemplate(tenantId: string, actorUserId: string, dto: UpsertNotificationTemplateDto) {
    const saved = await this.prisma.withTenant(tenantId, (tx) =>
      tx.notificationTemplate.upsert({
        where: { tenantId_code: { tenantId, code: dto.code } },
        update: {
          category: dto.category,
          titleEn: dto.titleEn,
          titleUr: dto.titleUr,
          bodyEn: dto.bodyEn,
          bodyUr: dto.bodyUr,
        },
        create: {
          tenantId,
          code: dto.code,
          category: dto.category,
          titleEn: dto.titleEn,
          titleUr: dto.titleUr,
          bodyEn: dto.bodyEn,
          bodyUr: dto.bodyUr,
        },
      }),
    );

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'NOTIFICATION_TEMPLATE_UPSERTED',
      entityType: 'NotificationTemplate',
      entityId: saved.id,
      afterJson: { code: dto.code, category: dto.category },
    });

    return saved;
  }

  async getQuotaSummary(tenantId: string) {
    const monthKey = new Date().toISOString().slice(0, 7);
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.tenantMessageQuota.upsert({
        where: { tenantId_monthKey: { tenantId, monthKey } },
        update: {},
        create: { tenantId, monthKey, monthlyLimit: 5000, usedCount: 0 },
      }),
    );
  }
}
