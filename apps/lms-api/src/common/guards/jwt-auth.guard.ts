import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import * as jwt from 'jsonwebtoken';
import type { PermissionAction, SystemRoleCode } from '@lms/shared';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import type { AuthenticatedUserContext, LmsRequest } from '../types/request-context';

interface JwtAccessPayload {
  sub: string;
  tenantId: string;
  sessionId: string;
  email: string | null;
  fullName: string;
  roles: SystemRoleCode[];
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly env = loadEnv();

  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /**
   * Authenticates the Bearer JWT, checks session revocation and tenant binding,
   * and loads active RBAC permissions onto request.user.
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const req = context.switchToHttp().getRequest<LmsRequest>();
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException({
        code: 'MISSING_TOKEN',
        message: 'Authentication token is required.',
      });
    }

    const token = authHeader.slice(7);
    let payload: JwtAccessPayload;
    try {
      payload = jwt.verify(token, this.env.JWT_ACCESS_SECRET) as JwtAccessPayload;
    } catch {
      throw new UnauthorizedException({
        code: 'INVALID_TOKEN',
        message: 'Access token is invalid or expired.',
      });
    }

    if (req.tenant && req.tenant.id !== payload.tenantId) {
      throw new ForbiddenException({
        code: 'TENANT_MISMATCH',
        message: 'Token does not belong to the requested institution.',
      });
    }

    const revoked = await this.redis.get(`session:revoked:${payload.sessionId}`);
    if (revoked) {
      throw new UnauthorizedException({
        code: 'SESSION_REVOKED',
        message: 'This session has been revoked. Please sign in again.',
      });
    }

    const permissions = await this.loadUserPermissions(payload.tenantId, payload.sub);
    req.user = {
      userId: payload.sub,
      tenantId: payload.tenantId,
      sessionId: payload.sessionId,
      email: payload.email,
      fullName: payload.fullName,
      roles: payload.roles,
      permissions,
    } satisfies AuthenticatedUserContext;

    return true;
  }

  private async loadUserPermissions(
    tenantId: string,
    userId: string,
  ): Promise<Array<{ resource: string; action: PermissionAction; scope: string }>> {
    const cacheKey = `rbac:perms:${tenantId}:${userId}`;
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    const userRoles = await this.prisma.withTenant(tenantId, async (tx) =>
      tx.userRole.findMany({
        where: { userId },
        include: { role: { include: { permissions: true } } },
      }),
    );

    const permissions = userRoles.flatMap((ur) =>
      ur.role.permissions.map((p) => ({
        resource: p.resource,
        action: p.action as PermissionAction,
        scope: p.scope,
      })),
    );

    await this.redis.setEx(cacheKey, 60, JSON.stringify(permissions));
    return permissions;
  }
}
