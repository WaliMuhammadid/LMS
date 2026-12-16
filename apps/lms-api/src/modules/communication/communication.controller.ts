import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import {
  createAnnouncementSchema,
  createChatThreadSchema,
  reportChatMessageSchema,
  sendChatMessageSchema,
  updateNotificationPreferencesSchema,
  upsertNotificationTemplateSchema,
  type CreateAnnouncementDto,
  type CreateChatThreadDto,
  type ReportChatMessageDto,
  type SendChatMessageDto,
  type UpdateNotificationPreferencesDto,
  type UpsertNotificationTemplateDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { CommunicationService } from './communication.service';
import { NotificationsService } from './notifications.service';

@Controller('api/v1')
export class CommunicationController {
  constructor(
    private readonly communicationService: CommunicationService,
    private readonly notificationsService: NotificationsService,
  ) {}

  @RequirePermission('communication', 'READ')
  @Get('communication/announcements')
  async listAnnouncements(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.communicationService.listAnnouncements(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'CREATE')
  @Post('communication/announcements')
  async createAnnouncement(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createAnnouncementSchema)) body: CreateAnnouncementDto,
  ) {
    const data = await this.communicationService.createAnnouncement(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Post('communication/announcements/:id/ack')
  async ackAnnouncement(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.communicationService.acknowledgeAnnouncement(user.tenantId, user.userId, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'CREATE')
  @Post('communication/threads')
  async createThread(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createChatThreadSchema)) body: CreateChatThreadDto,
  ) {
    const data = await this.communicationService.createThread(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Get('communication/threads/:id/messages')
  async listMessages(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.communicationService.listThreadMessages(user.tenantId, user, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'CREATE')
  @Post('communication/threads/:id/messages')
  async sendMessage(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(sendChatMessageSchema)) body: SendChatMessageDto,
  ) {
    const data = await this.communicationService.sendMessage(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'UPDATE')
  @Patch('communication/threads/:id/mute')
  async muteThread(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body() body: { isMuted: boolean },
  ) {
    const data = await this.communicationService.toggleMute(user.tenantId, user.userId, id, Boolean(body?.isMuted));
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'CREATE')
  @Post('communication/messages/:id/report')
  async reportMessage(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(reportChatMessageSchema)) body: ReportChatMessageDto,
  ) {
    const data = await this.communicationService.reportMessage(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'EXPORT')
  @Get('communication/safeguarding/export')
  async exportSafeguarding(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.communicationService.exportSafeguardingLogs(user.tenantId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Get('notifications')
  async listNotifications(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.notificationsService.listNotifications(user.tenantId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'UPDATE')
  @Post('notifications/mark-all-read')
  async markAllRead(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.notificationsService.markAllRead(user.tenantId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Get('notifications/preferences')
  async getPreferences(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.notificationsService.getPreferences(user.tenantId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'UPDATE')
  @Patch('notifications/preferences')
  async updatePreferences(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(updateNotificationPreferencesSchema)) body: UpdateNotificationPreferencesDto,
  ) {
    const data = await this.notificationsService.updatePreferences(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Get('notifications/templates')
  async listTemplates(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.notificationsService.listTemplates(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'UPDATE')
  @Post('notifications/templates')
  async upsertTemplate(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(upsertNotificationTemplateSchema)) body: UpsertNotificationTemplateDto,
  ) {
    const data = await this.notificationsService.upsertTemplate(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('communication', 'READ')
  @Get('notifications/quota')
  async getQuota(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.notificationsService.getQuotaSummary(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }
}
