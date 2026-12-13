import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import {
  createAssignmentSchema,
  gradeSubmissionSchema,
  submitAssignmentSchema,
  type CreateAssignmentDto,
  type GradeSubmissionDto,
  type SubmitAssignmentDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { AssignmentsService } from './assignments.service';

@Controller('api/v1')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @RequirePermission('assignments', 'READ')
  @Get('courses/:courseId/assignments')
  async list(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseId') courseId: string,
  ) {
    const data = await this.assignmentsService.listByCourse(user.tenantId, courseId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('assignments', 'CREATE')
  @Post('courses/:courseId/assignments')
  async create(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseId') courseId: string,
    @Body(new ZodValidationPipe(createAssignmentSchema)) body: CreateAssignmentDto,
  ) {
    const data = await this.assignmentsService.createAssignment(user.tenantId, courseId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('assignments', 'CREATE')
  @Post('assignments/:id/submissions')
  async submit(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(submitAssignmentSchema)) body: SubmitAssignmentDto,
  ) {
    const data = await this.assignmentsService.submit(user.tenantId, id, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('assignments', 'READ')
  @Get('assignments/:id/submissions')
  async listSubmissions(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.assignmentsService.listSubmissions(user.tenantId, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('assignments', 'UPDATE')
  @Patch('submissions/:id/grade')
  async grade(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(gradeSubmissionSchema)) body: GradeSubmissionDto,
  ) {
    const data = await this.assignmentsService.gradeSubmission(
      user.tenantId,
      id,
      user.userId,
      body,
    );
    return { success: true, data, requestId: req.requestId };
  }
}
