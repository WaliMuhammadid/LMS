import { Injectable, NotFoundException } from '@nestjs/common';
import type { UpdateBrandingDto, UpdateTenantSettingsDto } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class TenantService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Returns public branding and status metadata for login and suspended screens.
   */
  async getPublicInfo(tenantId: string) {
    return this.prisma.withSystemBypass(async (tx) => {
      const tenant = await tx.tenant.findUnique({
        where: { id: tenantId },
        select: {
          id: true,
          slug: true,
          name: true,
          status: true,
          academicMode: true,
          defaultLocale: true,
          brandingJson: true,
        },
      });
      if (!tenant) {
        throw new NotFoundException({ code: 'TENANT_NOT_FOUND', message: 'Institution not found.' });
      }
      return tenant;
    });
  }

  /**
   * Returns subscription plan limits and live usage metrics for the tenant.
   */
  async getEntitlements(tenantId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const row = await tx.tenantEntitlement.findUnique({ where: { tenantId } });
      if (!row) {
        throw new NotFoundException({ code: 'ENTITLEMENTS_NOT_FOUND', message: 'Entitlements missing.' });
      }
      return {
        planCode: row.planCode,
        maxStudents: row.maxStudents,
        maxTeachers: row.maxTeachers,
        maxStorageBytes: Number(row.maxStorageBytes),
        enabledModules: row.enabledModules,
        currentStudents: row.currentStudents,
        currentTeachers: row.currentTeachers,
        currentStorageBytes: Number(row.currentStorageBytes),
        syncedAt: row.syncedAt,
      };
    });
  }

  /**
   * Updates tenant branding (name, primaryColor, logos, contact info) and records an audit entry.
   */
  async updateBranding(tenantId: string, actorUserId: string, dto: UpdateBrandingDto) {
    const updated = await this.prisma.withSystemBypass(async (tx) => {
      const current = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });
      const prevBranding = (current.brandingJson as Record<string, unknown>) ?? {};
      const nextBranding = {
        ...prevBranding,
        ...(dto.primaryColor !== undefined ? { primaryColor: dto.primaryColor } : {}),
        ...(dto.logoLightUrl !== undefined ? { logoLightUrl: dto.logoLightUrl } : {}),
        ...(dto.logoDarkUrl !== undefined ? { logoDarkUrl: dto.logoDarkUrl } : {}),
        ...(dto.address !== undefined ? { address: dto.address } : {}),
        ...(dto.contactEmail !== undefined ? { contactEmail: dto.contactEmail } : {}),
        ...(dto.contactPhone !== undefined ? { contactPhone: dto.contactPhone } : {}),
      };

      return tx.tenant.update({
        where: { id: tenantId },
        data: {
          ...(dto.name ? { name: dto.name } : {}),
          brandingJson: nextBranding,
        },
      });
    });

    await this.redis.del(`tenant:resolve:slug:${updated.slug}`);
    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'BRANDING_UPDATED',
      entityType: 'Tenant',
      entityId: tenantId,
      afterJson: dto,
    });
    return updated;
  }

  /**
   * Updates institution operational settings (mode, locale, timezone, currency, 2FA policy).
   */
  async updateSettings(tenantId: string, actorUserId: string, dto: UpdateTenantSettingsDto) {
    const updated = await this.prisma.withSystemBypass(async (tx) => {
      const current = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });
      const prevSettings = (current.settingsJson as Record<string, unknown>) ?? {};
      const nextSettings = {
        ...prevSettings,
        ...(dto.require2faForAdmins !== undefined
          ? { require2faForAdmins: dto.require2faForAdmins }
          : {}),
      };

      return tx.tenant.update({
        where: { id: tenantId },
        data: {
          ...(dto.academicMode ? { academicMode: dto.academicMode } : {}),
          ...(dto.defaultLocale ? { defaultLocale: dto.defaultLocale } : {}),
          ...(dto.timezone ? { timezone: dto.timezone } : {}),
          ...(dto.currency ? { currency: dto.currency } : {}),
          settingsJson: nextSettings,
        },
      });
    });

    await this.redis.del(`tenant:resolve:slug:${updated.slug}`);
    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'TENANT_SETTINGS_UPDATED',
      entityType: 'Tenant',
      entityId: tenantId,
      afterJson: dto,
    });
    return updated;
  }
}
