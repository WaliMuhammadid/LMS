import { Controller, Get, Query, Req } from '@nestjs/common';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import type { LmsRequest } from '../../common/types/request-context';
import { AuditService } from './audit.service';

@Controller('api/v1/audit-logs')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  /**
   * Returns paginated immutable audit events for the authenticated institution.
   */
  @RequirePermission('audit_logs', 'READ')
  @Get()
  async list(
    @Req() req: LmsRequest,
    @Query('page') page = '1',
    @Query('limit') limit = '25',
    @Query('action') action?: string,
  ) {
    const tenantId = req.user!.tenantId;
    const result = await this.auditService.list(tenantId, Number(page), Number(limit), action);
    return {
      success: true,
      data: result.items,
      meta: result.meta,
      requestId: req.requestId,
    };
  }
}
