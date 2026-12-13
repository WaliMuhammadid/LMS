import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedUserContext, LmsRequest } from '../types/request-context';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUserContext | undefined => {
    const req = ctx.switchToHttp().getRequest<LmsRequest>();
    return req.user;
  },
);
