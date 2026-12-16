import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { AnalyticsService } from './analytics.service';

const notifyAdvisorsSchema = z.object({
  studentIds: z.array(z.string().uuid()).min(1).max(200),
});

@Controller('api/v1/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @RequirePermission('analytics', 'READ')
  @Get('dashboard')
  async getDashboard(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.analyticsService.getDashboard(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('analytics', 'READ')
  @Get('at-risk')
  async getAtRisk(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.analyticsService.getAtRiskStudents(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('analytics', 'CREATE')
  @Post('at-risk/notify-advisors')
  async notifyAdvisors(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(notifyAdvisorsSchema)) body: { studentIds: string[] },
  ) {
    const data = await this.analyticsService.notifyAdvisors(user.tenantId, user, body.studentIds);
    return { success: true, data, requestId: req.requestId };
  }
}
