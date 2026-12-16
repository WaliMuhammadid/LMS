import { Body, Controller, Get, Param, Post, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import {
  createBackupExportSchema,
  generateReportSchema,
  type CreateBackupExportDto,
  type GenerateReportDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { ReportsService } from './reports.service';

@Controller('api/v1')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @RequirePermission('reports', 'READ')
  @Get('reports/jobs')
  async listReportJobs(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.reportsService.listReportJobs(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('reports', 'EXPORT')
  @Post('reports/generate')
  async generateReport(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(generateReportSchema)) body: GenerateReportDto,
  ) {
    const data = await this.reportsService.generateReport(req.tenant!, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('reports', 'EXPORT')
  @Get('reports/jobs/:id/download')
  async downloadReport(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const { buffer, contentType, fileName } = await this.reportsService.downloadReport(
      user.tenantId,
      user,
      id,
    );
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(buffer);
  }

  @RequirePermission('backups', 'READ')
  @Get('backups')
  async listBackups(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.reportsService.listBackups(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('backups', 'CREATE')
  @Post('backups/export')
  async createBackupExport(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createBackupExportSchema)) body: CreateBackupExportDto,
  ) {
    const data = await this.reportsService.createBackupExport(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('backups', 'EXPORT')
  @Get('backups/:id/download')
  async downloadBackup(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const { buffer, fileName } = await this.reportsService.downloadBackup(user.tenantId, user, id);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(buffer);
  }

  @RequirePermission('backups', 'READ')
  @Get('backups/usage-sync')
  async getUsageSyncStatus(@Req() req: LmsRequest) {
    const data = await this.reportsService.getUsageSyncStatus(req.tenant!);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('backups', 'CREATE')
  @Post('backups/usage-sync/run')
  async runUsageSync(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.reportsService.syncUsageToWebsite(req.tenant!, user);
    return { success: true, data, requestId: req.requestId };
  }
}
