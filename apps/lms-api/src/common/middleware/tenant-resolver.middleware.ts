import { ForbiddenException, Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Response } from 'express';
import { randomUUID } from 'node:crypto';
import type { OptionalModule, TenantStatus } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import type { LmsRequest, ResolvedTenantContext } from '../types/request-context';

@Injectable()
export class TenantResolverMiddleware implements NestMiddleware {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /**
   * Resolves the current tenant from X-Tenant-Slug or Host subdomain/custom domain,
   * caches the result in Redis, and blocks suspended/cancelled tenant traffic.
   */
  async use(req: LmsRequest, _res: Response, next: NextFunction): Promise<void> {
    req.requestId = (req.headers['x-request-id'] as string) || `req_${randomUUID()}`;

    if (req.path.startsWith('/internal/') || req.path.startsWith('/api/v1/health')) {
      return next();
    }

    const slugHeader = (req.headers['x-tenant-slug'] as string | undefined)?.trim().toLowerCase();
    const hostHeader = ((req.headers['x-forwarded-host'] as string) || req.headers.host || '')
      .split(':')[0]
      .trim()
      .toLowerCase();

    const slugFromHost = this.extractSubdomainSlug(hostHeader);
    const lookupKey = slugHeader ? `slug:${slugHeader}` : `host:${hostHeader}:${slugFromHost ?? ''}`;

    const cached = await this.redis.get(`tenant:resolve:${lookupKey}`);
    let resolved: ResolvedTenantContext | null = cached ? JSON.parse(cached) : null;

    if (!resolved) {
      resolved = await this.lookupTenant(slugHeader || slugFromHost, hostHeader);
      if (resolved) {
        await this.redis.setEx(`tenant:resolve:${lookupKey}`, 300, JSON.stringify(resolved));
      }
    }

    if (resolved) {
      req.tenant = resolved;
      const isPublicMetaRoute =
        req.path === '/api/v1/tenant/public-info' || req.path === '/api/v1/auth/sso/providers';
      if ((resolved.status === 'SUSPENDED' || resolved.status === 'CANCELLED') && !isPublicMetaRoute) {
        throw new ForbiddenException({
          code: 'TENANT_SUSPENDED',
          message: 'This institution subscription is suspended. Please contact your administrator.',
        });
      }
    }

    next();
  }

  private extractSubdomainSlug(host: string): string | null {
    if (!host || host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      return null;
    }
    const parts = host.split('.');
    if (parts.length >= 2 && parts[parts.length - 1] === 'localhost') {
      return parts[0];
    }
    if (parts.length >= 3 && !['www', 'api'].includes(parts[0])) {
      return parts[0];
    }
    return null;
  }

  private async lookupTenant(
    slug: string | null,
    host: string,
  ): Promise<ResolvedTenantContext | null> {
    return this.prisma.withSystemBypass(async (tx) => {
      let tenant = slug
        ? await tx.tenant.findUnique({ where: { slug }, include: { entitlements: true } })
        : null;

      if (!tenant && host) {
        const domainRow = await tx.tenantDomain.findUnique({
          where: { domain: host },
          include: { tenant: { include: { entitlements: true } } },
        });
        if (domainRow?.verifiedAt) {
          tenant = domainRow.tenant;
        }
      }

      if (!tenant) {
        return null;
      }

      return {
        id: tenant.id,
        slug: tenant.slug,
        name: tenant.name,
        status: tenant.status as TenantStatus,
        academicMode: tenant.academicMode,
        defaultLocale: tenant.defaultLocale,
        planCode: tenant.entitlements?.planCode ?? 'STARTER',
        enabledModules: (tenant.entitlements?.enabledModules as OptionalModule[]) ?? [],
      };
    });
  }
}
