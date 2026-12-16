import { Body, Controller, Get, Header, Param, Post, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import {
  createGradingScaleSchema,
  releaseTermResultsSchema,
  upsertGradebookEntriesSchema,
  type CreateGradingScaleDto,
  type ReleaseTermResultsDto,
  type UpsertGradebookEntriesDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { GradebookService } from './gradebook.service';

@Controller('api/v1')
export class GradebookController {
  constructor(private readonly gradebookService: GradebookService) {}

  @RequirePermission('gradebook', 'READ')
  @Get('grading-scales')
  async listScales(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.gradebookService.listScales(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'CREATE')
  @Post('grading-scales')
  async createScale(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createGradingScaleSchema)) body: CreateGradingScaleDto,
  ) {
    const data = await this.gradebookService.createScale(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'READ')
  @Get('gradebook/offerings/:courseOfferingId')
  async getCourseGradebook(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseOfferingId') courseOfferingId: string,
  ) {
    const data = await this.gradebookService.getCourseGradebook(user.tenantId, courseOfferingId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'UPDATE')
  @Post('gradebook/entries')
  async upsertEntries(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(upsertGradebookEntriesSchema)) body: UpsertGradebookEntriesDto,
  ) {
    const data = await this.gradebookService.upsertEntries(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'APPROVE')
  @Post('gradebook/release')
  async releaseTermResults(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(releaseTermResultsSchema)) body: ReleaseTermResultsDto,
  ) {
    const data = await this.gradebookService.releaseTermResults(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'READ')
  @Get('report-cards/:termId/:studentId')
  async getReportCard(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('termId') termId: string,
    @Param('studentId') studentId: string,
  ) {
    const data = await this.gradebookService.getReportCard(user.tenantId, termId, studentId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('gradebook', 'EXPORT')
  @Get('report-cards/:termId/:studentId/pdf')
  @Header('Content-Type', 'application/pdf')
  async downloadReportCardPdf(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('termId') termId: string,
    @Param('studentId') studentId: string,
    @Res() res: Response,
  ) {
    const pdf = await this.gradebookService.exportReportCardPdf(user.tenantId, termId, studentId);
    res.setHeader('Content-Disposition', `attachment; filename="report-card-${studentId}.pdf"`);
    res.send(pdf);
  }
}
