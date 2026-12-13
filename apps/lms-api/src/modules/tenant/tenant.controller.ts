import { BadRequestException, Body, Controller, Get, Patch, Req } from '@nestjs/common';
import {
  updateBrandingSchema,
  updateTenantSettingsSchema,
  type UpdateBrandingDto,
  type UpdateTenantSettingsDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { TenantService } from './tenant.service';

@Controller('api/v1/tenant')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Public()
  @Get('public-info')
  async publicInfo(@Req() req: LmsRequest) {
    if (!req.tenant) {
      throw new BadRequestException({
        code: 'TENANT_NOT_RESOLVED',
        message: 'No institution matched this domain or X-Tenant-Slug.',
      });
    }
    const data = await this.tenantService.getPublicInfo(req.tenant.id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('tenant', 'READ')
  @Get('entitlements')
  async entitlements(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.tenantService.getEntitlements(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('tenant', 'UPDATE')
  @Patch('branding')
  async updateBranding(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(updateBrandingSchema)) body: UpdateBrandingDto,
  ) {
    const data = await this.tenantService.updateBranding(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('tenant', 'UPDATE')
  @Patch('settings')
  async updateSettings(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(updateTenantSettingsSchema)) body: UpdateTenantSettingsDto,
  ) {
    const data = await this.tenantService.updateSettings(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
