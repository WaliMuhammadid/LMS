import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import {
  createAdmissionSchema,
  linkGuardianSchema,
  promoteStudentsSchema,
  type CreateAdmissionDto,
  type LinkGuardianDto,
  type PromoteStudentsDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { SisService } from './sis.service';

@Controller('api/v1')
export class SisController {
  constructor(private readonly sisService: SisService) {}

  @RequirePermission('sis', 'READ')
  @Get('students')
  async listStudents(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('search') search?: string,
    @Query('campusId') campusId?: string,
    @Query('classId') classId?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    const result = await this.sisService.listStudents(user.tenantId, {
      search,
      campusId,
      classId,
      status,
      page: Number(page),
      limit: Number(limit),
    });
    return { success: true, data: result.items, meta: result.meta, requestId: req.requestId };
  }

  @RequirePermission('sis', 'READ')
  @Get('students/:id')
  async getStudent(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.sisService.getStudentById(user.tenantId, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('sis', 'READ')
  @Get('students/:id/id-card')
  async getIdCard(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.sisService.getIdCardPayload(user.tenantId, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('sis', 'CREATE')
  @Post('admissions')
  async createAdmission(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createAdmissionSchema)) body: CreateAdmissionDto,
  ) {
    const data = await this.sisService.createAdmission(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('sis', 'UPDATE')
  @Post('students/:id/guardians')
  async linkGuardian(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(linkGuardianSchema)) body: LinkGuardianDto,
  ) {
    const data = await this.sisService.linkGuardian(user.tenantId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('sis', 'APPROVE')
  @Post('students/promote')
  async promote(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(promoteStudentsSchema)) body: PromoteStudentsDto,
  ) {
    const data = await this.sisService.promoteStudents(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
