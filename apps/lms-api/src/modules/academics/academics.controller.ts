import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import {
  createAcademicYearSchema,
  createCampusSchema,
  createClassSchema,
  createCourseOfferingSchema,
  createDepartmentSchema,
  createProgramSchema,
  createSectionSchema,
  createSubjectSchema,
  createTermSchema,
  createTimetableSlotSchema,
  type CreateAcademicYearDto,
  type CreateCampusDto,
  type CreateClassDto,
  type CreateCourseOfferingDto,
  type CreateDepartmentDto,
  type CreateProgramDto,
  type CreateSectionDto,
  type CreateSubjectDto,
  type CreateTermDto,
  type CreateTimetableSlotDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { AcademicsService } from './academics.service';

@Controller('api/v1/academics')
export class AcademicsController {
  constructor(private readonly academicsService: AcademicsService) {}

  @RequirePermission('academics', 'READ')
  @Get('overview')
  async overview(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.academicsService.getOverview(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('campuses')
  async createCampus(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createCampusSchema)) body: CreateCampusDto,
  ) {
    const data = await this.academicsService.createCampus(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('departments')
  async createDepartment(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createDepartmentSchema)) body: CreateDepartmentDto,
  ) {
    const data = await this.academicsService.createDepartment(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('programs')
  async createProgram(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createProgramSchema)) body: CreateProgramDto,
  ) {
    const data = await this.academicsService.createProgram(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('classes')
  async createClass(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createClassSchema)) body: CreateClassDto,
  ) {
    const data = await this.academicsService.createClass(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('sections')
  async createSection(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createSectionSchema)) body: CreateSectionDto,
  ) {
    const data = await this.academicsService.createSection(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('subjects')
  async createSubject(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createSubjectSchema)) body: CreateSubjectDto,
  ) {
    const data = await this.academicsService.createSubject(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('academic-years')
  async createAcademicYear(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createAcademicYearSchema)) body: CreateAcademicYearDto,
  ) {
    const data = await this.academicsService.createAcademicYear(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('terms')
  async createTerm(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createTermSchema)) body: CreateTermDto,
  ) {
    const data = await this.academicsService.createTerm(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('course-offerings')
  async createOffering(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createCourseOfferingSchema)) body: CreateCourseOfferingDto,
  ) {
    const data = await this.academicsService.createCourseOffering(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'READ')
  @Get('timetable')
  async listTimetable(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('sectionId') sectionId?: string,
  ) {
    const data = await this.academicsService.listTimetable(user.tenantId, sectionId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('academics', 'CREATE')
  @Post('timetable/slots')
  async createTimetableSlot(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createTimetableSlotSchema)) body: CreateTimetableSlotDto,
  ) {
    const data = await this.academicsService.createTimetableSlot(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
