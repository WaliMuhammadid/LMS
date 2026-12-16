import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { TokenPurpose, UserStatus } from '@prisma/client';
import {
  SYSTEM_ROLES,
  type ProvisionTenantDto,
  type UpdateEntitlementsDto,
  type UpdateLifecycleDto,
} from '@lms/shared';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';

@Injectable()
export class ProvisioningService {
  private readonly env = loadEnv();

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /**
   * Idempotently provisions a new tenant, entitlements, 10 system roles,
   * and an initial Institution Admin with a single-use Set-Password token.
   */
  async provisionTenant(dto: ProvisionTenantDto, idempotencyKey: string) {
    const cacheKey = `provision:idemp:${idempotencyKey}`;
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    const result = await this.prisma.withSystemBypass(async (tx) => {
      const existingBySub = await tx.tenant.findUnique({
        where: { subscriptionId: dto.subscriptionId },
      });
      if (existingBySub) {
        return {
          tenantId: existingBySub.id,
          subscriptionId: existingBySub.subscriptionId,
          lmsLoginUrl: `https://${existingBySub.slug}.${this.env.LMS_BASE_DOMAIN}/login`,
          onboardingEmailQueued: false,
          idempotentHit: true,
        };
      }

      const slugConflict = await tx.tenant.findUnique({ where: { slug: dto.slug } });
      if (slugConflict) {
        throw new ConflictException({
          code: 'SLUG_TAKEN',
          message: `Subdomain slug '${dto.slug}' is already in use.`,
        });
      }

      const tenant = await tx.tenant.create({
        data: {
          subscriptionId: dto.subscriptionId,
          slug: dto.slug,
          name: dto.institutionName,
          academicMode: dto.academicMode,
          status: dto.plan.status,
          defaultLocale: dto.defaultLocale,
          currency: dto.currency,
          timezone: dto.timezone,
          brandingJson: { primaryColor: '#1D4ED8', contactEmail: dto.admin.email },
          settingsJson: { academicYear: '2026-2027', require2faForAdmins: false },
        },
      });

      await tx.tenantEntitlement.create({
        data: {
          tenantId: tenant.id,
          planCode: dto.plan.planCode,
          maxStudents: dto.plan.maxStudents,
          maxTeachers: dto.plan.maxTeachers,
          maxStorageBytes: BigInt(dto.plan.maxStorageBytes),
          enabledModules: dto.plan.enabledModules,
        },
      });

      let adminRoleId = '';
      for (const code of SYSTEM_ROLES) {
        const role = await tx.role.create({
          data: {
            tenantId: tenant.id,
            code,
            name: code.replace(/_/g, ' '),
            isSystem: true,
          },
        });
        if (code === 'INSTITUTION_ADMIN') {
          adminRoleId = role.id;
          await tx.rolePermission.createMany({
            data: [
              { tenantId: tenant.id, roleId: role.id, resource: 'tenant', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'tenant', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'roles', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'roles', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'audit_logs', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'storage', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'academics', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'academics', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'sis', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'sis', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'sis', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'sis', action: 'APPROVE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'imports', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'imports', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'courses', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'courses', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'courses', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'assignments', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'assignments', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'assignments', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'quizzes', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'quizzes', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'quizzes', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'live_classes', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'live_classes', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'live_classes', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'gradebook', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'gradebook', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'gradebook', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'gradebook', action: 'APPROVE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'gradebook', action: 'EXPORT', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'attendance', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'attendance', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'attendance', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'attendance', action: 'APPROVE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'calendar', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'calendar', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'calendar', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'calendar', action: 'DELETE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'fees', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'fees', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'fees', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'fees', action: 'APPROVE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'communication', action: 'READ', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'communication', action: 'CREATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'communication', action: 'UPDATE', scope: 'ALL' },
              { tenantId: tenant.id, roleId: role.id, resource: 'communication', action: 'EXPORT', scope: 'ALL' },
            ],
          });
        }
      }

      const adminUser = await tx.user.create({
        data: {
          tenantId: tenant.id,
          email: dto.admin.email.toLowerCase(),
          phone: dto.admin.phone ?? null,
          fullName: dto.admin.fullName,
          status: UserStatus.PENDING_SETUP,
          locale: dto.defaultLocale,
        },
      });

      await tx.userRole.create({
        data: { tenantId: tenant.id, userId: adminUser.id, roleId: adminRoleId },
      });

      const rawToken = randomBytes(32).toString('hex');
      const tokenHash = createHash('sha256').update(rawToken).digest('hex');
      await tx.authToken.create({
        data: {
          tenantId: tenant.id,
          userId: adminUser.id,
          purpose: TokenPurpose.SET_PASSWORD,
          tokenHash,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId: tenant.id,
          actorRole: 'SYSTEM_PROVISIONING',
          action: 'TENANT_PROVISIONED',
          entityType: 'Tenant',
          entityId: tenant.id,
          afterJson: { subscriptionId: dto.subscriptionId, planCode: dto.plan.planCode },
        },
      });

      return {
        tenantId: tenant.id,
        subscriptionId: dto.subscriptionId,
        lmsLoginUrl: `https://${tenant.slug}.${this.env.LMS_BASE_DOMAIN}/login`,
        adminUserId: adminUser.id,
        onboardingEmailQueued: true,
        setPasswordTokenPreview: this.env.NODE_ENV !== 'production' ? rawToken : undefined,
      };
    });

    await this.redis.setEx(cacheKey, 3600, JSON.stringify(result));
    return result;
  }

  /**
   * Updates plan quotas and enabled optional modules from the Subscription Website.
   */
  async updateEntitlements(tenantId: string, dto: UpdateEntitlementsDto) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.tenantEntitlement.findUnique({ where: { tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'TENANT_NOT_FOUND', message: 'Tenant not found.' });
      }
      const next = await tx.tenantEntitlement.update({
        where: { tenantId },
        data: {
          planCode: dto.planCode,
          maxStudents: dto.maxStudents,
          maxTeachers: dto.maxTeachers,
          maxStorageBytes: BigInt(dto.maxStorageBytes),
          enabledModules: dto.enabledModules,
          syncedAt: new Date(),
        },
      });
      await tx.auditLog.create({
        data: {
          tenantId,
          actorRole: 'SYSTEM_PROVISIONING',
          action: 'ENTITLEMENTS_SYNCED',
          entityType: 'TenantEntitlement',
          entityId: tenantId,
          afterJson: dto,
        },
      });
      return next;
    });

    await this.invalidateTenantCache(tenantId);
    return {
      tenantId: updated.tenantId,
      planCode: updated.planCode,
      enabledModules: updated.enabledModules,
    };
  }

  /**
   * Transitions tenant status (ACTIVE, GRACE_PERIOD, SUSPENDED, CANCELLED).
   */
  async updateLifecycle(tenantId: string, dto: UpdateLifecycleDto) {
    const tenant = await this.prisma.withSystemBypass(async (tx) => {
      const found = await tx.tenant.findUnique({ where: { id: tenantId } });
      if (!found) {
        throw new NotFoundException({ code: 'TENANT_NOT_FOUND', message: 'Tenant not found.' });
      }
      const updated = await tx.tenant.update({
        where: { id: tenantId },
        data: { status: dto.status },
      });
      await tx.auditLog.create({
        data: {
          tenantId,
          actorRole: 'SYSTEM_PROVISIONING',
          action: 'TENANT_LIFECYCLE_UPDATED',
          entityType: 'Tenant',
          entityId: tenantId,
          beforeJson: { status: found.status },
          afterJson: { status: dto.status, reason: dto.reason ?? null },
        },
      });
      return updated;
    });

    await this.invalidateTenantCache(tenantId, tenant.slug);
    return { tenantId: tenant.id, status: tenant.status };
  }

  private async invalidateTenantCache(tenantId: string, slug?: string): Promise<void> {
    if (slug) {
      await this.redis.del(`tenant:resolve:slug:${slug}`);
    }
    await this.redis.del(`tenant:entitlements:${tenantId}`);
  }
}
