import { Body, Controller, Delete, Get, Param, Post, Req } from '@nestjs/common';
import {
  assignTransportRiderSchema,
  createTransportRouteSchema,
  createTransportVehicleSchema,
  type AssignTransportRiderDto,
  type CreateTransportRouteDto,
  type CreateTransportVehicleDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequireModule } from '../../common/decorators/require-module.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { TransportService } from './transport.service';

@RequireModule('TRANSPORT')
@Controller('api/v1/transport')
export class TransportController {
  constructor(private readonly transportService: TransportService) {}

  @RequirePermission('transport', 'READ')
  @Get('vehicles')
  async listVehicles(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.transportService.listVehicles(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'CREATE')
  @Post('vehicles')
  async addVehicle(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createTransportVehicleSchema)) body: CreateTransportVehicleDto,
  ) {
    const data = await this.transportService.addVehicle(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'READ')
  @Get('routes')
  async listRoutes(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.transportService.listRoutes(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'CREATE')
  @Post('routes')
  async addRoute(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createTransportRouteSchema)) body: CreateTransportRouteDto,
  ) {
    const data = await this.transportService.addRoute(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'READ')
  @Get('assignments')
  async listAssignments(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.transportService.listAssignments(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'CREATE')
  @Post('assignments')
  async assignRider(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(assignTransportRiderSchema)) body: AssignTransportRiderDto,
  ) {
    const data = await this.transportService.assignRider(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('transport', 'DELETE')
  @Delete('assignments/:id')
  async removeAssignment(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body() body?: { reason?: string },
  ) {
    const data = await this.transportService.removeAssignment(user.tenantId, user, id, body?.reason);
    return { success: true, data, requestId: req.requestId };
  }
}
