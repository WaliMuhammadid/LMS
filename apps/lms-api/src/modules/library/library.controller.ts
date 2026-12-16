import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import {
  createLibraryBookSchema,
  issueLibraryBookSchema,
  returnLibraryBookSchema,
  type CreateLibraryBookDto,
  type IssueLibraryBookDto,
  type ReturnLibraryBookDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequireModule } from '../../common/decorators/require-module.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { LibraryService } from './library.service';

@RequireModule('LIBRARY')
@Controller('api/v1/library')
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @RequirePermission('library', 'READ')
  @Get('books')
  async listBooks(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.libraryService.listBooks(user.tenantId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('library', 'CREATE')
  @Post('books')
  async addBook(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createLibraryBookSchema)) body: CreateLibraryBookDto,
  ) {
    const data = await this.libraryService.addBook(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('library', 'READ')
  @Get('loans')
  async listLoans(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.libraryService.listLoans(user.tenantId, user);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('library', 'CREATE')
  @Post('loans/issue')
  async issueBook(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(issueLibraryBookSchema)) body: IssueLibraryBookDto,
  ) {
    const data = await this.libraryService.issueBook(user.tenantId, user, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('library', 'UPDATE')
  @Post('loans/:id/return')
  async returnBook(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(returnLibraryBookSchema)) body: ReturnLibraryBookDto,
  ) {
    const data = await this.libraryService.returnBook(user.tenantId, user, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
