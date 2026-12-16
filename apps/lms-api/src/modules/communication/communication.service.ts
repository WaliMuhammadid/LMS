import {
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import type {
  CreateAnnouncementDto,
  CreateChatThreadDto,
  ReportChatMessageDto,
  SendChatMessageDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';

const DM_RATE_LIMIT_PER_MIN = 30;
const STAFF_OR_TEACHER_ROLES = new Set([
  'SUPER_ADMIN',
  'INSTITUTION_ADMIN',
  'PRINCIPAL_DEAN',
  'HOD',
  'TEACHER',
  'ACCOUNTANT',
  'LIBRARIAN',
  'STAFF',
]);

@Injectable()
export class CommunicationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    @Optional() private readonly redis?: RedisService,
  ) {}

  private isStrictlyStudent(roles: string[]): boolean {
    return roles.includes('STUDENT') && !roles.some((r) => STAFF_OR_TEACHER_ROLES.has(r));
  }

  private isStrictlyParent(roles: string[]): boolean {
    return roles.includes('PARENT_GUARDIAN') && !roles.some((r) => STAFF_OR_TEACHER_ROLES.has(r));
  }

  async listAnnouncements(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.announcement.findMany({
        where: { tenantId },
        include: { _count: { select: { acks: true } } },
        orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
      }),
    );
  }

  async createAnnouncement(tenantId: string, user: AuthenticatedUserContext, dto: CreateAnnouncementDto) {
    const created = await this.prisma.withTenant(tenantId, async (tx) => {
      const dbUser = await tx.user.findFirst({ where: { id: user.userId, tenantId } });
      return tx.announcement.create({
        data: {
          tenantId,
          authorUserId: user.userId,
          authorName: dbUser?.fullName ?? user.email ?? 'Staff',
          authorRole: user.roles[0] ?? 'INSTITUTION_ADMIN',
          title: dto.title,
          titleUr: dto.titleUr ?? null,
          body: dto.body,
          bodyUr: dto.bodyUr ?? null,
          audienceScope: dto.audienceScope,
          sectionId: dto.sectionId ?? null,
          isPinned: dto.isPinned,
          isUrgent: dto.isUrgent,
          channelsJson: dto.channels,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: user.userId,
      action: 'ANNOUNCEMENT_PUBLISHED',
      entityType: 'Announcement',
      entityId: created.id,
      afterJson: { title: dto.title, audienceScope: dto.audienceScope, channels: dto.channels },
    });

    return created;
  }

  async acknowledgeAnnouncement(tenantId: string, userId: string, announcementId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.announcementAck.upsert({
        where: { tenantId_announcementId_userId: { tenantId, announcementId, userId } },
        update: {},
        create: { tenantId, announcementId, userId },
      }),
    );
  }

  /**
   * Creates a direct, group, or course-forum thread while enforcing safeguarding rules:
   * - Student-to-student DMs are OFF by default (tenant.settingsJson.allowStudentDms).
   * - Parents can only initiate threads with their own linked child's teachers.
   */
  async createThread(tenantId: string, user: AuthenticatedUserContext, dto: CreateChatThreadDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const tenant = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });
      const settings = (tenant.settingsJson ?? {}) as Record<string, unknown>;
      const allowStudentDms = settings.allowStudentDms === true;

      const targetUsers = await tx.user.findMany({
        where: { tenantId, id: { in: dto.participantUserIds } },
        include: { userRoles: { include: { role: true } } },
      });

      if (dto.type === 'DIRECT' && this.isStrictlyStudent(user.roles) && !allowStudentDms) {
        const anyStudentTarget = targetUsers.some((u) =>
          this.isStrictlyStudent(u.userRoles.map((ur) => ur.role.code)),
        );
        if (anyStudentTarget) {
          throw new ForbiddenException({
            code: 'STUDENT_DMS_DISABLED',
            message: 'Student-to-student direct messages are disabled by institution policy.',
          });
        }
      }

      if (dto.type === 'DIRECT' && this.isStrictlyParent(user.roles)) {
        const parentUser = await tx.user.findFirst({ where: { id: user.userId, tenantId } });
        const guardianLinks = await tx.studentGuardian.findMany({
          where: {
            tenantId,
            guardian: {
              tenantId,
              OR: [
                ...(parentUser?.email ? [{ email: parentUser.email }] : []),
                ...(parentUser?.phone ? [{ phone: parentUser.phone }] : []),
              ],
            },
          },
          select: { studentId: true },
        });
        const childIds = guardianLinks.map((g) => g.studentId);
        const enrollments = await tx.enrollment.findMany({
          where: { tenantId, studentId: { in: childIds }, status: 'ACTIVE' },
          select: { sectionId: true },
        });
        const offerings = await tx.courseOffering.findMany({
          where: { tenantId, sectionId: { in: enrollments.map((e) => e.sectionId) } },
          select: { teacherId: true },
        });
        const allowedTeacherIds = new Set(offerings.map((o) => o.teacherId).filter(Boolean));

        for (const target of targetUsers) {
          if (!allowedTeacherIds.has(target.id)) {
            throw new ForbiddenException({
              code: 'PARENT_TEACHER_SCOPE_DENIED',
              message: 'Parents can only message teachers assigned to their own linked children.',
            });
          }
        }
      }

      const sender = await tx.user.findFirst({ where: { id: user.userId, tenantId } });
      const thread = await tx.chatThread.create({
        data: {
          tenantId,
          type: dto.type,
          title: dto.title ?? null,
          courseOfferingId: dto.courseOfferingId ?? null,
          createdBy: user.userId,
        },
      });

      const participantsData = [
        {
          tenantId,
          threadId: thread.id,
          userId: user.userId,
          displayName: sender?.fullName ?? user.email ?? 'User',
          roleCode: user.roles[0] ?? 'USER',
        },
        ...targetUsers
          .filter((u) => u.id !== user.userId)
          .map((u) => ({
            tenantId,
            threadId: thread.id,
            userId: u.id,
            displayName: u.fullName,
            roleCode: u.userRoles[0]?.role.code ?? 'USER',
          })),
      ];

      await tx.chatParticipant.createMany({ data: participantsData });
      return thread;
    });
  }

  /**
   * Lists messages in a thread while stripping student PII when the caller is a student.
   */
  async listThreadMessages(tenantId: string, user: AuthenticatedUserContext, threadId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const participant = await tx.chatParticipant.findFirst({
        where: { tenantId, threadId, userId: user.userId },
      });
      if (!participant && !user.roles.includes('INSTITUTION_ADMIN') && !user.roles.includes('SUPER_ADMIN')) {
        throw new ForbiddenException({ code: 'NOT_THREAD_PARTICIPANT', message: 'Access denied to thread.' });
      }

      const messages = await tx.chatMessage.findMany({
        where: { tenantId, threadId },
        orderBy: { createdAt: 'asc' },
      });

      const studentCaller = this.isStrictlyStudent(user.roles);
      return messages.map((m) => ({
        id: m.id,
        threadId: m.threadId,
        senderUserId: studentCaller && m.senderRole === 'STUDENT' && m.senderUserId !== user.userId ? 'student' : m.senderUserId,
        senderName: m.senderName,
        senderRole: m.senderRole,
        body: m.body,
        attachmentKey: m.attachmentKey,
        createdAt: m.createdAt,
      }));
    });
  }

  /**
   * Sends a message inside a thread, enforcing the 30 DMs/min per-user rate limit and publishing to Redis.
   */
  async sendMessage(tenantId: string, user: AuthenticatedUserContext, threadId: string, dto: SendChatMessageDto) {
    if (this.redis) {
      const rateKey = `rl:dm:${tenantId}:${user.userId}`;
      const count = await this.redis.incrWithExpiry(rateKey, 60);
      if (count > DM_RATE_LIMIT_PER_MIN) {
        throw new HttpException(
          {
            code: 'RATE_LIMIT_EXCEEDED',
            message: `Message rate limit exceeded (${DM_RATE_LIMIT_PER_MIN} messages/minute). Please wait.`,
          },
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
    }

    const message = await this.prisma.withTenant(tenantId, async (tx) => {
      const participant = await tx.chatParticipant.findFirst({
        where: { tenantId, threadId, userId: user.userId },
      });
      if (!participant) {
        throw new ForbiddenException({ code: 'NOT_THREAD_PARTICIPANT', message: 'Not a participant of this thread.' });
      }

      const created = await tx.chatMessage.create({
        data: {
          tenantId,
          threadId,
          senderUserId: user.userId,
          senderName: participant.displayName,
          senderRole: participant.roleCode,
          body: dto.body,
          attachmentKey: dto.attachmentKey ?? null,
        },
      });

      await tx.chatThread.update({ where: { id: threadId }, data: { updatedAt: new Date() } });
      return created;
    });

    const rawRedis = this.redis?.getRawClient();
    if (rawRedis) {
      try {
        await rawRedis.publish(
          `lms:chat:${tenantId}:${threadId}`,
          JSON.stringify(message),
        );
      } catch {
        // Non-blocking if Redis pub/sub is offline in unit tests.
      }
    }

    return message;
  }

  async toggleMute(tenantId: string, userId: string, threadId: string, isMuted: boolean) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const participant = await tx.chatParticipant.findFirst({
        where: { tenantId, threadId, userId },
      });
      if (!participant) {
        throw new NotFoundException({ code: 'PARTICIPANT_NOT_FOUND', message: 'Thread participant not found.' });
      }
      return tx.chatParticipant.update({
        where: { id: participant.id },
        data: { isMuted },
      });
    });
  }

  async reportMessage(tenantId: string, userId: string, messageId: string, dto: ReportChatMessageDto) {
    const report = await this.prisma.withTenant(tenantId, async (tx) => {
      const msg = await tx.chatMessage.findFirst({ where: { id: messageId, tenantId } });
      if (!msg) {
        throw new NotFoundException({ code: 'MESSAGE_NOT_FOUND', message: 'Message not found.' });
      }
      return tx.messageReport.create({
        data: {
          tenantId,
          messageId: msg.id,
          threadId: msg.threadId,
          reportedBy: userId,
          reason: dto.reason ?? null,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: userId,
      action: 'CHAT_MESSAGE_REPORTED',
      entityType: 'ChatMessage',
      entityId: messageId,
      afterJson: { reportId: report.id, reason: dto.reason ?? null },
    });

    return report;
  }

  async exportSafeguardingLogs(tenantId: string, actorUserId: string) {
    const logs = await this.prisma.withTenant(tenantId, async (tx) => {
      const threads = await tx.chatThread.findMany({
        where: { tenantId },
        include: { messages: { orderBy: { createdAt: 'asc' } } },
        orderBy: { createdAt: 'desc' },
      });
      const reports = await tx.messageReport.findMany({
        where: { tenantId },
        orderBy: { createdAt: 'desc' },
      });
      return { exportedAt: new Date().toISOString(), threads, reports };
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'SAFEGUARDING_CHAT_LOGS_EXPORTED',
      entityType: 'Tenant',
      entityId: tenantId,
      afterJson: { threadCount: logs.threads.length, reportCount: logs.reports.length },
    });

    return logs;
  }
}
