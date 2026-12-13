import { Body, Controller, Get, Param, Patch, Req } from '@nestjs/common';
import { z } from 'zod';
import { PERMISSION_ACTIONS, PERMISSION_SCOPES } from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { RbacService } from './rbac.service';

const updatePermissionsBodySchema = z.object({
  permissions: z.array(
    z.object({
      resource: z.string().min(1).max(80),
      action: z.enum(PERMISSION_ACTIONS),
      scope: z.enum(PERMISSION_SCOPES).default('ALL'),
    }),
  ),
});

@Controller('api/v1/roles')
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @RequirePermission('roles', 'READ')
  @Get()
  async list(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.rbacService.listRoles(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('roles', 'UPDATE')
  @Patch(':roleId/permissions')
  async updatePermissions(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('roleId') roleId: string,
    @Body(new ZodValidationPipe(updatePermissionsBodySchema))
    body: z.infer<typeof updatePermissionsBodySchema>,
  ) {
    const data = await this.rbacService.updateRolePermissions(
      user.tenantId,
      user.userId,
      roleId,
      body.permissions,
    );
    return { success: true, data, requestId: req.requestId };
  }
}
