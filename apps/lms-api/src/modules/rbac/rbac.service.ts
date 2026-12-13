import { Injectable, NotFoundException } from '@nestjs/common';
import type { PermissionAction, PermissionScope } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class RbacService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Lists all roles and assigned permissions for the tenant.
   */
  async listRoles(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.role.findMany({
        where: { tenantId },
        include: { permissions: true },
        orderBy: { name: 'asc' },
      }),
    );
  }

  /**
   * Replaces a role's permission list and invalidates affected users' Redis caches.
   */
  async updateRolePermissions(
    tenantId: string,
    actorUserId: string,
    roleId: string,
    permissions: Array<{ resource: string; action: PermissionAction; scope: PermissionScope }>,
  ) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const role = await tx.role.findFirst({ where: { id: roleId, tenantId } });
      if (!role) {
        throw new NotFoundException({ code: 'ROLE_NOT_FOUND', message: 'Role not found.' });
      }

      await tx.rolePermission.deleteMany({ where: { tenantId, roleId } });
      if (permissions.length > 0) {
        await tx.rolePermission.createMany({
          data: permissions.map((p) => ({
            tenantId,
            roleId,
            resource: p.resource,
            action: p.action,
            scope: p.scope,
          })),
        });
      }

      const assignedUsers = await tx.userRole.findMany({
        where: { tenantId, roleId },
        select: { userId: true },
      });
      for (const ur of assignedUsers) {
        await this.redis.del(`rbac:perms:${tenantId}:${ur.userId}`);
      }

      return tx.role.findUniqueOrThrow({
        where: { id: roleId },
        include: { permissions: true },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'ROLE_PERMISSIONS_UPDATED',
      entityType: 'Role',
      entityId: roleId,
      afterJson: { permissionsCount: permissions.length },
    });

    return updated;
  }
}
