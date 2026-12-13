import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { OptionalModule } from '@lms/shared';
import { REQUIRED_MODULE_KEY } from '../decorators/require-module.decorator';
import type { LmsRequest } from '../types/request-context';

@Injectable()
export class EntitlementGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  /**
   * Enforces subscription plan module gating before controller execution.
   */
  canActivate(context: ExecutionContext): boolean {
    const requiredModule = this.reflector.getAllAndOverride<OptionalModule | undefined>(
      REQUIRED_MODULE_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredModule) {
      return true;
    }

    const req = context.switchToHttp().getRequest<LmsRequest>();
    const enabled = req.tenant?.enabledModules ?? [];
    if (!enabled.includes(requiredModule)) {
      throw new ForbiddenException({
        code: 'MODULE_NOT_IN_PLAN',
        message: `Module ${requiredModule} is not enabled for your current subscription plan.`,
        details: { module: requiredModule },
      });
    }

    return true;
  }
}
