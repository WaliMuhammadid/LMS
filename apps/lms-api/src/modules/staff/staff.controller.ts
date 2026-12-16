import { Body, Controller, Get, Param, Patch, Post, Query, Req, Res } from '@nestjs/common';
import type { Response } from 'express';
import {
  payrollRunCreateSchema,
  payslipAdjustmentSchema,
  staffLeaveCreateSchema,
  staffLeaveReviewSchema,
  staffProfileCreateSchema,
  staffProfileUpdateSchema,
  type PayrollRunCreateDto,
  type PayslipAdjustmentDto,
  type StaffLeaveCreateDto,
  type StaffLeaveReviewDto,
  type StaffProfileCreateDto,
  type StaffProfileUpdateDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { StaffService } from './staff.service';

@Controller('api/v1/staff')
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @RequirePermission('staff', 'READ')
  @Get()
  async listStaff(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.staffService.listStaff(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('staff', 'READ')
  @Get('leaves')
  async listLeaves(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.staffService.listLeaves(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('staff', 'CREATE')
  @Post('leaves')
  async applyLeave(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(staffLeaveCreateSchema)) body: StaffLeaveCreateDto,
  ) {
    const data = await this.staffService.applyLeave(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('staff', 'APPROVE')
  @Patch('leaves/:id/review')
  async reviewLeave(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(staffLeaveReviewSchema)) body: StaffLeaveReviewDto,
  ) {
    const data = await this.staffService.reviewLeave(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payroll', 'READ')
  @Get('payroll/runs')
  async listPayrollRuns(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.staffService.listPayrollRuns(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payroll', 'CREATE')
  @Post('payroll/runs')
  async createPayrollRun(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(payrollRunCreateSchema)) body: PayrollRunCreateDto,
  ) {
    const data = await this.staffService.createPayrollRun(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payroll', 'APPROVE')
  @Post('payroll/runs/:id/release')
  async releasePayrollRun(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.staffService.releasePayrollRun(user.tenantId, user, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payslips', 'READ')
  @Get('payslips')
  async listPayslips(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('runId') runId?: string,
  ) {
    const data = await this.staffService.listPayslips(user.tenantId, user, runId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payslips', 'READ')
  @Get('payslips/:id')
  async getPayslip(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.staffService.getPayslipById(user.tenantId, user, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payroll', 'UPDATE')
  @Patch('payslips/:id/adjust')
  async adjustPayslip(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(payslipAdjustmentSchema)) body: PayslipAdjustmentDto,
  ) {
    const data = await this.staffService.adjustPayslip(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payroll', 'APPROVE')
  @Post('payslips/:id/reversal')
  async reversePayslip(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(payslipAdjustmentSchema)) body: PayslipAdjustmentDto,
  ) {
    const data = await this.staffService.reverseReleasedPayslip(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('payslips', 'READ')
  @Get('payslips/:id/pdf')
  async downloadPayslipPdf(
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const { buffer, fileName } = await this.staffService.getPayslipPdf(user.tenantId, user, id);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(buffer);
  }

  @RequirePermission('staff', 'READ')
  @Get(':id')
  async getStaffById(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Query('includeFullBank') includeFullBank?: string,
  ) {
    const data = await this.staffService.getStaffById(
      user.tenantId,
      user,
      id,
      includeFullBank === 'true',
    );
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('staff', 'CREATE')
  @Post()
  async createStaff(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(staffProfileCreateSchema)) body: StaffProfileCreateDto,
  ) {
    const data = await this.staffService.createStaff(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('staff', 'UPDATE')
  @Patch(':id')
  async updateStaff(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(staffProfileUpdateSchema)) body: StaffProfileUpdateDto,
  ) {
    const data = await this.staffService.updateStaff(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
