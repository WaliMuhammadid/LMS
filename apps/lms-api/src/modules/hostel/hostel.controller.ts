import { Body, Controller, Get, Param, Patch, Post, Req } from '@nestjs/common';
import {
  allocateHostelRoomSchema,
  createGatePassSchema,
  createHostelBuildingSchema,
  createHostelRoomSchema,
  reviewGatePassSchema,
  type AllocateHostelRoomDto,
  type CreateGatePassDto,
  type CreateHostelBuildingDto,
  type CreateHostelRoomDto,
  type ReviewGatePassDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequireModule } from '../../common/decorators/require-module.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { HostelService } from './hostel.service';

@RequireModule('HOSTEL')
@Controller('api/v1/hostel')
export class HostelController {
  constructor(private readonly hostelService: HostelService) {}

  @RequirePermission('hostel', 'READ')
  @Get('buildings')
  async listBuildings(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.hostelService.listBuildingsAndRooms(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'CREATE')
  @Post('buildings')
  async addBuilding(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createHostelBuildingSchema)) body: CreateHostelBuildingDto,
  ) {
    const data = await this.hostelService.addBuilding(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'CREATE')
  @Post('rooms')
  async addRoom(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createHostelRoomSchema)) body: CreateHostelRoomDto,
  ) {
    const data = await this.hostelService.addRoom(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'READ')
  @Get('allocations')
  async listAllocations(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.hostelService.listAllocations(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'CREATE')
  @Post('allocations')
  async allocateRoom(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(allocateHostelRoomSchema)) body: AllocateHostelRoomDto,
  ) {
    const data = await this.hostelService.allocateRoom(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'READ')
  @Get('gate-passes')
  async listGatePasses(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.hostelService.listGatePasses(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'CREATE')
  @Post('gate-passes')
  async requestGatePass(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createGatePassSchema)) body: CreateGatePassDto,
  ) {
    const data = await this.hostelService.requestGatePass(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('hostel', 'APPROVE')
  @Patch('gate-passes/:id/review')
  async reviewGatePass(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(reviewGatePassSchema)) body: ReviewGatePassDto,
  ) {
    const data = await this.hostelService.reviewGatePass(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
