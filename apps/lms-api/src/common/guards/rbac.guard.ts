import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRED_PERMISSION_KEY, type RequiredPermissionMeta } from '../decorators/require-permission.decorator';
import type { LmsRequest } from '../types/request-context';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  /**
   * Verifies that the authenticated user holds the required resource/action permission.
   */
  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<RequiredPermissionMeta | undefined>(
      REQUIRED_PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required) {
      return true;
    }

    const req = context.switchToHttp().getRequest<LmsRequest>();
    const user = req.user;
    if (!user) {
      throw new ForbiddenException({ code: 'FORBIDDEN', message: 'Access denied.' });
    }

    if (user.roles.includes('SUPER_ADMIN')) {
      return true;
    }

    const allowed = user.permissions.some(
      (p) => p.resource === required.resource && p.action === required.action,
    );
    if (!allowed) {
      throw new ForbiddenException({
        code: 'INSUFFICIENT_PERMISSION',
        message: `Missing permission: ${required.resource}:${required.action}`,
      });
    }

    return true;
  }
}
