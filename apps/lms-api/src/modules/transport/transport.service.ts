import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  AssignTransportRiderDto,
  CreateTransportRouteDto,
  CreateTransportVehicleDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

const TRANSPORT_ADMIN_ROLES = new Set(['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'STAFF']);

@Injectable()
export class TransportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listVehicles(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.transportVehicle.findMany({ where: { tenantId }, orderBy: { vehicleCode: 'asc' } }),
    );
  }

  async addVehicle(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: CreateTransportVehicleDto,
  ) {
    const vehicle = await this.prisma.withTenant(tenantId, (tx) =>
      tx.transportVehicle.create({ data: { tenantId, ...dto } }),
    );
    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'TRANSPORT_VEHICLE_ADDED',
      entityType: 'TransportVehicle',
      entityId: vehicle.id,
      afterJson: { vehicleCode: dto.vehicleCode },
    });
    return vehicle;
  }

  async listRoutes(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.transportRoute.findMany({
        where: { tenantId },
        include: { vehicle: true, _count: { select: { assignments: true } } },
        orderBy: { routeCode: 'asc' },
      }),
    );
  }

  async addRoute(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: CreateTransportRouteDto,
  ) {
    const route = await this.prisma.withTenant(tenantId, (tx) =>
      tx.transportRoute.create({
        data: {
          tenantId,
          routeCode: dto.routeCode,
          name: dto.name,
          vehicleId: dto.vehicleId,
          stopsJson: dto.stopsJson,
          monthlyFeePaisa: dto.monthlyFeePaisa,
        },
      }),
    );
    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'TRANSPORT_ROUTE_ADDED',
      entityType: 'TransportRoute',
      entityId: route.id,
      afterJson: { routeCode: dto.routeCode, monthlyFeePaisa: dto.monthlyFeePaisa },
    });
    return route;
  }

  async listAssignments(tenantId: string, caller: AuthenticatedUserContext) {
    const isAdmin = caller.roles.some((r) => TRANSPORT_ADMIN_ROLES.has(r));
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.transportAssignment.findMany({
        where: {
          tenantId,
          ...(isAdmin ? {} : { userId: caller.userId }),
        },
        include: { route: { select: { routeCode: true, name: true, monthlyFeePaisa: true } } },
        orderBy: { assignedAt: 'desc' },
      }),
    );
  }

  async assignRider(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: AssignTransportRiderDto,
  ) {
    const assignment = await this.prisma.withTenant(tenantId, (tx) =>
      tx.transportAssignment.upsert({
        where: { tenantId_userId: { tenantId, userId: dto.userId } },
        update: { routeId: dto.routeId, pickupStop: dto.pickupStop },
        create: {
          tenantId,
          routeId: dto.routeId,
          userId: dto.userId,
          riderName: dto.riderName,
          riderRole: dto.riderRole,
          pickupStop: dto.pickupStop,
        },
      }),
    );
    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'TRANSPORT_RIDER_ASSIGNED',
      entityType: 'TransportAssignment',
      entityId: assignment.id,
      afterJson: { routeId: dto.routeId, userId: dto.userId },
    });
    return assignment;
  }

  async removeAssignment(
    tenantId: string,
    caller: AuthenticatedUserContext,
    assignmentId: string,
    reason?: string,
  ) {
    const existing = await this.prisma.withTenant(tenantId, async (tx) => {
      const found = await tx.transportAssignment.findFirst({ where: { id: assignmentId, tenantId } });
      if (!found) {
        throw new NotFoundException({
          code: 'ASSIGNMENT_NOT_FOUND',
          message: 'Transport assignment not found.',
        });
      }
      await tx.transportAssignment.delete({ where: { id: assignmentId } });
      return found;
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'TRANSPORT_ASSIGNMENT_REMOVED',
      entityType: 'TransportAssignment',
      entityId: assignmentId,
      beforeJson: { riderName: existing.riderName, routeId: existing.routeId },
      afterJson: { reason: reason ?? null },
    });
    return { removed: true };
  }
}
