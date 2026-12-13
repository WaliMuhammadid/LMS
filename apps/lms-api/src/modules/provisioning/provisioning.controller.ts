import { Body, Controller, Headers, HttpCode, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import {
  provisionTenantSchema,
  updateEntitlementsSchema,
  updateLifecycleSchema,
  type ProvisionTenantDto,
  type UpdateEntitlementsDto,
  type UpdateLifecycleDto,
} from '@lms/shared';
import { Public } from '../../common/decorators/public.decorator';
import { InternalHmacGuard } from '../../common/guards/internal-hmac.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { LmsRequest } from '../../common/types/request-context';
import { ProvisioningService } from './provisioning.service';

@Public()
@UseGuards(InternalHmacGuard)
@Controller('internal/v1/tenants')
export class ProvisioningController {
  constructor(private readonly provisioningService: ProvisioningService) {}

  /**
   * Provisions a new LMS institution tenant from the Marketing & Subscription Website.
   */
  @Post('provision')
  async provision(
    @Req() req: LmsRequest,
    @Headers('idempotency-key') idempotencyKey: string,
    @Body(new ZodValidationPipe(provisionTenantSchema)) body: ProvisionTenantDto,
  ) {
    const data = await this.provisioningService.provisionTenant(body, idempotencyKey);
    return { success: true, data, requestId: req.requestId };
  }

  /**
   * Synchronizes subscription plan limits and enabled modules for an existing tenant.
   */
  @Put(':tenantId/entitlements')
  async updateEntitlements(
    @Req() req: LmsRequest,
    @Param('tenantId') tenantId: string,
    @Body(new ZodValidationPipe(updateEntitlementsSchema)) body: UpdateEntitlementsDto,
  ) {
    const data = await this.provisioningService.updateEntitlements(tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  /**
   * Updates tenant lifecycle state (TRIAL, ACTIVE, GRACE_PERIOD, SUSPENDED, CANCELLED).
   */
  @Post(':tenantId/lifecycle')
  @HttpCode(200)
  async updateLifecycle(
    @Req() req: LmsRequest,
    @Param('tenantId') tenantId: string,
    @Body(new ZodValidationPipe(updateLifecycleSchema)) body: UpdateLifecycleDto,
  ) {
    const data = await this.provisioningService.updateLifecycle(tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
