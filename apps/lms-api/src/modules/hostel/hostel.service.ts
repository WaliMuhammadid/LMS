import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type {
  AllocateHostelRoomDto,
  CreateGatePassDto,
  CreateHostelBuildingDto,
  CreateHostelRoomDto,
  ReviewGatePassDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

const HOSTEL_ADMIN_ROLES = new Set(['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'PRINCIPAL_DEAN', 'STAFF']);

@Injectable()
export class HostelService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listBuildingsAndRooms(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.hostelBuilding.findMany({
        where: { tenantId },
        include: { rooms: { orderBy: { roomNumber: 'asc' } } },
        orderBy: { name: 'asc' },
      }),
    );
  }

  async addBuilding(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: CreateHostelBuildingDto,
  ) {
    const building = await this.prisma.withTenant(tenantId, (tx) =>
      tx.hostelBuilding.create({ data: { tenantId, ...dto } }),
    );
    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'HOSTEL_BUILDING_ADDED',
      entityType: 'HostelBuilding',
      entityId: building.id,
      afterJson: { name: dto.name },
    });
    return building;
  }

  async addRoom(tenantId: string, caller: AuthenticatedUserContext, dto: CreateHostelRoomDto) {
    const room = await this.prisma.withTenant(tenantId, (tx) =>
      tx.hostelRoom.create({ data: { tenantId, ...dto } }),
    );
    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'HOSTEL_ROOM_ADDED',
      entityType: 'HostelRoom',
      entityId: room.id,
      afterJson: { buildingId: dto.buildingId, roomNumber: dto.roomNumber },
    });
    return room;
  }

  async listAllocations(tenantId: string, caller: AuthenticatedUserContext) {
    const isAdmin = caller.roles.some((r) => HOSTEL_ADMIN_ROLES.has(r));
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.hostelAllocation.findMany({
        where: {
          tenantId,
          ...(isAdmin ? {} : { studentUserId: caller.userId }),
        },
        include: { room: { include: { building: { select: { name: true } } } } },
        orderBy: { allocatedAt: 'desc' },
      }),
    );
  }

  async allocateRoom(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: AllocateHostelRoomDto,
  ) {
    const allocation = await this.prisma.withTenant(tenantId, async (tx) => {
      const room = await tx.hostelRoom.findFirst({ where: { id: dto.roomId, tenantId } });
      if (!room) {
        throw new NotFoundException({ code: 'ROOM_NOT_FOUND', message: 'Hostel room not found.' });
      }
      if (room.occupiedBeds >= room.bedCapacity) {
        throw new BadRequestException({ code: 'ROOM_FULL', message: 'Hostel room is at capacity.' });
      }
      await tx.hostelRoom.update({
        where: { id: room.id },
        data: { occupiedBeds: { increment: 1 } },
      });
      return tx.hostelAllocation.create({ data: { tenantId, ...dto } });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'HOSTEL_ROOM_ALLOCATED',
      entityType: 'HostelAllocation',
      entityId: allocation.id,
      afterJson: { roomId: dto.roomId, studentId: dto.studentId },
    });
    return allocation;
  }

  async listGatePasses(tenantId: string, caller: AuthenticatedUserContext) {
    const isAdmin = caller.roles.some((r) => HOSTEL_ADMIN_ROLES.has(r));
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.hostelGatePass.findMany({
        where: {
          tenantId,
          ...(isAdmin ? {} : { studentUserId: caller.userId }),
        },
        orderBy: { createdAt: 'desc' },
      }),
    );
  }

  async requestGatePass(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: CreateGatePassDto,
  ) {
    const pass = await this.prisma.withTenant(tenantId, async (tx) => {
      const allocation = await tx.hostelAllocation.findFirst({
        where: { tenantId, studentId: dto.studentId },
        include: { room: { include: { building: true } } },
      });
      if (!allocation) {
        throw new NotFoundException({
          code: 'HOSTEL_ALLOCATION_NOT_FOUND',
          message: 'Student has no active hostel room allocation.',
        });
      }

      // Parent notification is NOT sent on creation; only sent once upon approval/rejection.
      return tx.hostelGatePass.create({
        data: {
          tenantId,
          studentId: dto.studentId,
          studentUserId: allocation.studentUserId,
          studentName: allocation.studentName,
          roomLabel: `${allocation.room.building.name} Rm ${allocation.room.roomNumber}`,
          leaveWindow: dto.leaveWindow,
          reason: dto.reason,
          status: 'PENDING',
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'HOSTEL_GATE_PASS_REQUESTED',
      entityType: 'HostelGatePass',
      entityId: pass.id,
      afterJson: { studentId: dto.studentId, leaveWindow: dto.leaveWindow },
    });

    return pass;
  }

  /**
   * Approves or rejects a pending gate pass, sends parent notification idempotently
   * (only once when transitioning out of PENDING), and records immutable audit logs.
   */
  async reviewGatePass(
    tenantId: string,
    caller: AuthenticatedUserContext,
    passId: string,
    dto: ReviewGatePassDto,
  ) {
    const now = new Date();
    const { updated, shouldNotifyParent } = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.hostelGatePass.findFirst({ where: { id: passId, tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'GATE_PASS_NOT_FOUND', message: 'Gate pass not found.' });
      }
      if (existing.status !== 'PENDING') {
        throw new BadRequestException({
          code: 'GATE_PASS_ALREADY_DECIDED',
          message: 'Gate pass has already been decided.',
        });
      }

      const shouldNotify = existing.parentNotifiedAt === null;
      const saved = await tx.hostelGatePass.update({
        where: { id: passId },
        data: {
          status: dto.decision,
          decidedByUserId: caller.userId,
          decidedByName: caller.fullName,
          decidedAt: now,
          reviewNotes: dto.reviewNotes,
          parentNotifiedAt: shouldNotify ? now : existing.parentNotifiedAt,
        },
      });
      return { updated: saved, shouldNotifyParent: shouldNotify };
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'HOSTEL_GATE_PASS_REVIEWED',
      entityType: 'HostelGatePass',
      entityId: passId,
      afterJson: {
        decision: dto.decision,
        decidedByName: caller.fullName,
        reviewNotes: dto.reviewNotes,
        parentNotifiedAt: updated.parentNotifiedAt?.toISOString() ?? null,
      },
    });

    if (shouldNotifyParent) {
      await this.audit.record({
        tenantId,
        actorUserId: caller.userId,
        actorRole: caller.roles[0] ?? null,
        action: 'HOSTEL_GATE_PASS_PARENT_NOTIFIED',
        entityType: 'HostelGatePass',
        entityId: passId,
        afterJson: {
          studentName: updated.studentName,
          decision: dto.decision,
          notifiedAt: now.toISOString(),
        },
      });
    }

    return updated;
  }
}
