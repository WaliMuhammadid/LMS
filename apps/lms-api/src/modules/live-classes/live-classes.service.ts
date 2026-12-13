import { Injectable, NotFoundException } from '@nestjs/common';
import { LiveProvider, LiveSessionStatus } from '@prisma/client';
import type { AttachRecordingDto, CreateLiveSessionDto } from '@lms/shared';
import { encryptField } from '@lms/shared/server';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LiveClassesService {
  private readonly env = loadEnv();

  constructor(private readonly prisma: PrismaService) {}

  /** Lists scheduled and past live sessions for a course offering. */
  async listByCourse(tenantId: string, courseOfferingId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.liveSession.findMany({
        where: { tenantId, courseOfferingId },
        orderBy: { startsAt: 'desc' },
      }),
    );
  }

  /** Schedules a Zoom, Google Meet, or Jitsi Meet session with encrypted host URL. */
  async schedule(tenantId: string, courseOfferingId: string, dto: CreateLiveSessionDto) {
    const hostUrlEnc = dto.hostUrl
      ? encryptField(dto.hostUrl, this.env.FIELD_ENCRYPTION_KEY)
      : null;

    return this.prisma.withTenant(tenantId, (tx) =>
      tx.liveSession.create({
        data: {
          tenantId,
          courseOfferingId,
          title: dto.title,
          provider: dto.provider as LiveProvider,
          joinUrl: dto.joinUrl,
          hostUrlEnc,
          startsAt: new Date(dto.startsAt),
          durationMin: dto.durationMin,
          status: LiveSessionStatus.SCHEDULED,
        },
      }),
    );
  }

  /** Logs attendance for the joining user and returns the join URL. */
  async joinSession(tenantId: string, sessionId: string, userId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const session = await tx.liveSession.findFirst({ where: { id: sessionId, tenantId } });
      if (!session) {
        throw new NotFoundException({ code: 'LIVE_SESSION_NOT_FOUND', message: 'Live session not found.' });
      }
      const attendees = new Set<string>(Array.isArray(session.attendeeIdsJson) ? (session.attendeeIdsJson as string[]) : []);
      attendees.add(userId);

      await tx.liveSession.update({
        where: { id: sessionId },
        data: { attendeeIdsJson: [...attendees] },
      });

      return { joinUrl: session.joinUrl, provider: session.provider, attendanceRecorded: true };
    });
  }

  /** Attaches a recording URL and marks the session ended. */
  async attachRecording(tenantId: string, sessionId: string, dto: AttachRecordingDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.liveSession.update({
        where: { id: sessionId },
        data: { recordingUrl: dto.recordingUrl, status: LiveSessionStatus.ENDED },
      }),
    );
  }
}
