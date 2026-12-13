import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import {
  attachRecordingSchema,
  createLiveSessionSchema,
  type AttachRecordingDto,
  type CreateLiveSessionDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { LiveClassesService } from './live-classes.service';

@Controller('api/v1')
export class LiveClassesController {
  constructor(private readonly liveService: LiveClassesService) {}

  @RequirePermission('live_classes', 'READ')
  @Get('courses/:courseId/live-sessions')
  async list(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseId') courseId: string,
  ) {
    const data = await this.liveService.listByCourse(user.tenantId, courseId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('live_classes', 'CREATE')
  @Post('courses/:courseId/live-sessions')
  async create(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseId') courseId: string,
    @Body(new ZodValidationPipe(createLiveSessionSchema)) body: CreateLiveSessionDto,
  ) {
    const data = await this.liveService.schedule(user.tenantId, courseId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('live_classes', 'READ')
  @Post('live-sessions/:id/join')
  async join(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.liveService.joinSession(user.tenantId, id, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('live_classes', 'UPDATE')
  @Patch('live-sessions/:id/recording')
  async attachRecording(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(attachRecordingSchema)) body: AttachRecordingDto,
  ) {
    const data = await this.liveService.attachRecording(user.tenantId, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
