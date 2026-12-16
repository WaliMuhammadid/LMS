import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req } from '@nestjs/common';
import {
  calendarEventCategorySchema,
  createCalendarEventSchema,
  updateCalendarEventSchema,
  type CreateCalendarEventDto,
  type UpdateCalendarEventDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { CalendarService } from './calendar.service';

@Controller('api/v1/calendar/events')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @RequirePermission('calendar', 'READ')
  @Get()
  async list(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('category') category?: string,
  ) {
    const parsedCategory = category ? calendarEventCategorySchema.parse(category) : undefined;
    const data = await this.calendarService.listEvents(user.tenantId, {
      from,
      to,
      category: parsedCategory,
    });
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('calendar', 'CREATE')
  @Post()
  async create(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createCalendarEventSchema)) body: CreateCalendarEventDto,
  ) {
    const data = await this.calendarService.createEvent(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('calendar', 'UPDATE')
  @Patch(':id')
  async update(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateCalendarEventSchema)) body: UpdateCalendarEventDto,
  ) {
    const data = await this.calendarService.updateEvent(user.tenantId, user.userId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('calendar', 'DELETE')
  @Delete(':id')
  async remove(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.calendarService.deleteEvent(user.tenantId, user.userId, id);
    return { success: true, data, requestId: req.requestId };
  }
}
