import { Injectable, NotFoundException } from '@nestjs/common';
import type { CalendarEventCategoryValue, CreateCalendarEventDto, UpdateCalendarEventDto } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class CalendarService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listEvents(
    tenantId: string,
    filters?: { from?: string; to?: string; category?: CalendarEventCategoryValue },
  ) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.calendarEvent.findMany({
        where: {
          tenantId,
          ...(filters?.category ? { category: filters.category } : {}),
          ...(filters?.from || filters?.to
            ? {
                startsAt: {
                  ...(filters.from ? { gte: new Date(filters.from) } : {}),
                  ...(filters.to ? { lte: new Date(filters.to) } : {}),
                },
              }
            : {}),
        },
        orderBy: { startsAt: 'asc' },
      }),
    );
  }

  async createEvent(tenantId: string, actorUserId: string, dto: CreateCalendarEventDto) {
    const event = await this.prisma.withTenant(tenantId, (tx) =>
      tx.calendarEvent.create({
        data: {
          tenantId,
          title: dto.title,
          titleUr: dto.titleUr ?? null,
          category: dto.category,
          startsAt: new Date(dto.startsAt),
          endsAt: dto.endsAt ? new Date(dto.endsAt) : null,
          isAllDay: dto.isAllDay,
          location: dto.location ?? null,
          courseOfferingId: dto.courseOfferingId ?? null,
          sectionId: dto.sectionId ?? null,
          reminderMinutes: dto.reminderMinutes,
          createdBy: actorUserId,
        },
      }),
    );

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'CALENDAR_EVENT_CREATED',
      entityType: 'CalendarEvent',
      entityId: event.id,
      afterJson: { title: event.title, category: event.category },
    });

    return event;
  }

  async updateEvent(tenantId: string, actorUserId: string, eventId: string, dto: UpdateCalendarEventDto) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.calendarEvent.findFirst({ where: { id: eventId, tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'EVENT_NOT_FOUND', message: 'Calendar event not found.' });
      }
      return tx.calendarEvent.update({
        where: { id: eventId },
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.titleUr !== undefined ? { titleUr: dto.titleUr } : {}),
          ...(dto.category !== undefined ? { category: dto.category } : {}),
          ...(dto.startsAt !== undefined ? { startsAt: new Date(dto.startsAt) } : {}),
          ...(dto.endsAt !== undefined ? { endsAt: new Date(dto.endsAt) } : {}),
          ...(dto.isAllDay !== undefined ? { isAllDay: dto.isAllDay } : {}),
          ...(dto.location !== undefined ? { location: dto.location } : {}),
          ...(dto.reminderMinutes !== undefined ? { reminderMinutes: dto.reminderMinutes } : {}),
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'CALENDAR_EVENT_UPDATED',
      entityType: 'CalendarEvent',
      entityId: eventId,
    });

    return updated;
  }

  async deleteEvent(tenantId: string, actorUserId: string, eventId: string) {
    await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.calendarEvent.findFirst({ where: { id: eventId, tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'EVENT_NOT_FOUND', message: 'Calendar event not found.' });
      }
      await tx.calendarEvent.delete({ where: { id: eventId } });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'CALENDAR_EVENT_DELETED',
      entityType: 'CalendarEvent',
      entityId: eventId,
    });

    return { deleted: true };
  }
}
