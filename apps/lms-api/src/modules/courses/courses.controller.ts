import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import {
  createLessonSchema,
  createModuleSchema,
  type CreateLessonDto,
  type CreateModuleDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { CoursesService } from './courses.service';

@Controller('api/v1')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @RequirePermission('courses', 'READ')
  @Get('courses')
  async list(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.coursesService.listCourses(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('courses', 'READ')
  @Get('courses/:id/workspace')
  async workspace(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const includeDrafts = user.roles.some((r) =>
      ['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'PRINCIPAL_DEAN', 'HOD', 'TEACHER'].includes(r),
    );
    const data = await this.coursesService.getWorkspace(user.tenantId, id, includeDrafts);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('courses', 'CREATE')
  @Post('courses/:id/modules')
  async createModule(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(createModuleSchema)) body: CreateModuleDto,
  ) {
    const data = await this.coursesService.createModule(user.tenantId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('courses', 'UPDATE')
  @Patch('modules/:moduleId/publish')
  async togglePublish(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('moduleId') moduleId: string,
    @Body() body: { isPublished: boolean },
  ) {
    const data = await this.coursesService.setModulePublished(
      user.tenantId,
      moduleId,
      Boolean(body.isPublished),
    );
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('courses', 'CREATE')
  @Post('modules/:moduleId/lessons')
  async createLesson(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('moduleId') moduleId: string,
    @Body(new ZodValidationPipe(createLessonSchema)) body: CreateLessonDto,
  ) {
    const data = await this.coursesService.createLesson(user.tenantId, moduleId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('courses', 'READ')
  @Post('lessons/:lessonId/complete')
  async completeLesson(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('lessonId') lessonId: string,
  ) {
    const data = await this.coursesService.completeLesson(user.tenantId, lessonId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }
}
