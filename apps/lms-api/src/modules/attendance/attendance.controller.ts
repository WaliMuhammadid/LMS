import { Body, Controller, Get, Param, Patch, Post, Query, Req } from '@nestjs/common';
import {
  createLeaveRequestSchema,
  reviewLeaveRequestSchema,
  saveAttendanceSessionSchema,
  type CreateLeaveRequestDto,
  type ReviewLeaveRequestDto,
  type SaveAttendanceSessionDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { AttendanceService } from './attendance.service';

@Controller('api/v1')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @RequirePermission('attendance', 'READ')
  @Get('attendance/sessions')
  async getSessionSheet(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('date') date: string,
    @Query('sectionId') sectionId: string,
    @Query('courseOfferingId') courseOfferingId?: string,
  ) {
    const data = await this.attendanceService.getSessionSheet(user.tenantId, {
      date,
      sectionId,
      courseOfferingId: courseOfferingId || null,
    });
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('attendance', 'READ')
  @Post('attendance/sessions/preview-alerts')
  async previewAlerts(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(saveAttendanceSessionSchema)) body: SaveAttendanceSessionDto,
  ) {
    const data = await this.attendanceService.previewParentAlerts(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('attendance', 'CREATE')
  @Post('attendance/sessions')
  async saveSession(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(saveAttendanceSessionSchema)) body: SaveAttendanceSessionDto,
  ) {
    const data = await this.attendanceService.saveSession(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('attendance', 'READ')
  @Get('attendance/leave-requests')
  async listLeaveRequests(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('status') status?: 'PENDING' | 'APPROVED' | 'REJECTED',
  ) {
    const data = await this.attendanceService.listLeaveRequests(user.tenantId, status);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('attendance', 'CREATE')
  @Post('attendance/leave-requests')
  async createLeaveRequest(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createLeaveRequestSchema)) body: CreateLeaveRequestDto,
  ) {
    const data = await this.attendanceService.createLeaveRequest(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('attendance', 'APPROVE')
  @Patch('attendance/leave-requests/:id')
  async reviewLeaveRequest(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(reviewLeaveRequestSchema)) body: ReviewLeaveRequestDto,
  ) {
    const data = await this.attendanceService.reviewLeaveRequest(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
