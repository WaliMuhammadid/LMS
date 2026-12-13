import { Body, Controller, Get, HttpCode, Param, Patch, Post, Put, Query, Req } from '@nestjs/common';
import {
  autosaveQuizAttemptSchema,
  createQuestionSchema,
  createQuizSchema,
  gradeQuizAttemptSchema,
  type AutosaveQuizAttemptDto,
  type CreateQuestionDto,
  type CreateQuizDto,
  type GradeQuizAttemptDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { QuizzesService } from './quizzes.service';

@Controller('api/v1')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @RequirePermission('quizzes', 'READ')
  @Get('question-bank')
  async listQuestions(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Query('subjectId') subjectId?: string,
  ) {
    const data = await this.quizzesService.listQuestionBank(user.tenantId, subjectId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'CREATE')
  @Post('question-bank')
  async createQuestion(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(createQuestionSchema)) body: CreateQuestionDto,
  ) {
    const data = await this.quizzesService.createQuestion(user.tenantId, user.userId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'CREATE')
  @Post('courses/:courseId/quizzes')
  async createQuiz(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('courseId') courseId: string,
    @Body(new ZodValidationPipe(createQuizSchema)) body: CreateQuizDto,
  ) {
    const data = await this.quizzesService.createQuiz(user.tenantId, courseId, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'READ')
  @Post('quizzes/:id/start')
  async start(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.quizzesService.startAttempt(user.tenantId, id, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'READ')
  @Put('quiz-attempts/:id/autosave')
  async autosave(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(autosaveQuizAttemptSchema)) body: AutosaveQuizAttemptDto,
  ) {
    const data = await this.quizzesService.autosaveAttempt(user.tenantId, id, body);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'READ')
  @Post('quiz-attempts/:id/submit')
  @HttpCode(200)
  async submit(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
  ) {
    const data = await this.quizzesService.submitAttempt(user.tenantId, id);
    return { success: true, data, requestId: req.requestId };
  }

  @RequirePermission('quizzes', 'UPDATE')
  @Patch('quiz-attempts/:id/grade')
  async grade(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(gradeQuizAttemptSchema)) body: GradeQuizAttemptDto,
  ) {
    const data = await this.quizzesService.gradeSubjective(user.tenantId, id, body);
    return { success: true, data, requestId: req.requestId };
  }
}
