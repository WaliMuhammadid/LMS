import { Body, Controller, Get, HttpCode, Param, Post, Req } from '@nestjs/common';
import { bulkImportRequestSchema, type BulkImportRequestDto, type ImportEntity } from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { ImportsService } from './imports.service';

@Controller('api/v1/imports')
export class ImportsController {
  constructor(private readonly importsService: ImportsService) {}

  @RequirePermission('imports', 'READ')
  @Get(':entity/template')
  getTemplate(@Req() req: LmsRequest, @Param('entity') entity: ImportEntity) {
    const data = this.importsService.getTemplateCsv(entity);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('imports', 'CREATE')
  @Post('dry-run')
  @HttpCode(200)
  async dryRun(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(bulkImportRequestSchema)) body: BulkImportRequestDto,
  ) {
    const data = await this.importsService.dryRun(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('imports', 'CREATE')
  @Post('commit')
  async commit(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(bulkImportRequestSchema)) body: BulkImportRequestDto,
  ) {
    const data = await this.importsService.commit(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
