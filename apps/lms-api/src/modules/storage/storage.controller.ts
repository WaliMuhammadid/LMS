import { Body, Controller, Post, Req } from '@nestjs/common';
import { presignUploadSchema, type PresignUploadDto } from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { StorageService } from './storage.service';

@Controller('api/v1/uploads')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @RequirePermission('storage', 'CREATE')
  @Post('presign')
  async presign(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(presignUploadSchema)) body: PresignUploadDto,
  ) {
    const data = await this.storageService.createPresignedUpload(user.tenantId, body);
    return { success: true, data, requestId: req.requestId };
  }
}
