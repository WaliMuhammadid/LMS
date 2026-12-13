import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { TokenPurpose } from '@prisma/client';
import {
  loginSchema,
  otpRequestSchema,
  otpVerifySchema,
  setPasswordSchema,
  twoFactorConfirmSchema,
  twoFactorVerifySchema,
  type LoginDto,
  type OtpRequestDto,
  type OtpVerifyDto,
  type SetPasswordDto,
  type TwoFactorVerifyDto,
} from '@lms/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { AuthenticatedUserContext, LmsRequest } from '../../common/types/request-context';
import { AuthService } from './auth.service';
import { TotpService } from './totp.service';

@Controller('api/v1/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly totpService: TotpService,
  ) {}

  private requireTenantId(req: LmsRequest): string {
    if (!req.tenant) {
      throw new BadRequestException({
        code: 'TENANT_REQUIRED',
        message: 'Institution host or X-Tenant-Slug header is required.',
      });
    }
    return req.tenant.id;
  }

  @Public()
  @Post('login')
  @HttpCode(200)
  async login(@Req() req: LmsRequest, @Body(new ZodValidationPipe(loginSchema)) body: LoginDto) {
    const data = await this.authService.login(this.requireTenantId(req), body, {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('otp/request')
  @HttpCode(200)
  async requestOtp(
    @Req() req: LmsRequest,
    @Body(new ZodValidationPipe(otpRequestSchema)) body: OtpRequestDto,
  ) {
    const data = await this.authService.requestOtp(this.requireTenantId(req), body);
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('otp/verify')
  @HttpCode(200)
  async verifyOtp(
    @Req() req: LmsRequest,
    @Body(new ZodValidationPipe(otpVerifySchema)) body: OtpVerifyDto,
  ) {
    const data = await this.authService.verifyOtp(this.requireTenantId(req), body, {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('set-password')
  @HttpCode(200)
  async setPassword(
    @Req() req: LmsRequest,
    @Body(new ZodValidationPipe(setPasswordSchema)) body: SetPasswordDto,
  ) {
    const data = await this.authService.consumePasswordToken(
      this.requireTenantId(req),
      TokenPurpose.SET_PASSWORD,
      body,
    );
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('password/reset')
  @HttpCode(200)
  async resetPassword(
    @Req() req: LmsRequest,
    @Body(new ZodValidationPipe(setPasswordSchema)) body: SetPasswordDto,
  ) {
    const data = await this.authService.consumePasswordToken(
      this.requireTenantId(req),
      TokenPurpose.RESET_PASSWORD,
      body,
    );
    return { success: true, data, requestId: req.requestId };
  }

  @Public()
  @Post('2fa/challenge')
  @HttpCode(200)
  async verifyTwoFactorChallenge(
    @Req() req: LmsRequest,
    @Body(new ZodValidationPipe(twoFactorVerifySchema)) body: TwoFactorVerifyDto,
  ) {
    const data = await this.authService.verifyTwoFactorChallenge(body, {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });
    return { success: true, data, requestId: req.requestId };
  }

  @Post('2fa/setup')
  async setupTwoFactor(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.totpService.setup(
      user.tenantId,
      user.userId,
      user.email ?? user.fullName,
      req.tenant?.name ?? 'LMS Portal',
    );
    return { success: true, data, requestId: req.requestId };
  }

  @Post('2fa/confirm')
  async confirmTwoFactor(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Body(new ZodValidationPipe(twoFactorConfirmSchema)) body: { code: string },
  ) {
    const data = await this.totpService.confirmEnable(user.tenantId, user.userId, body.code);
    return { success: true, data, requestId: req.requestId };
  }

  @Get('me')
  async me(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    return { success: true, data: user, requestId: req.requestId };
  }

  @Get('sessions')
  async listSessions(@Req() req: LmsRequest, @CurrentUser() user: AuthenticatedUserContext) {
    const data = await this.authService.listSessions(user.tenantId, user.userId);
    return { success: true, data, requestId: req.requestId };
  }

  @Delete('sessions/:sessionId')
  async revokeSession(
    @Req() req: LmsRequest,
    @CurrentUser() user: AuthenticatedUserContext,
    @Param('sessionId') sessionId: string,
  ) {
    const data = await this.authService.revokeSession(user.tenantId, user.userId, sessionId);
    return { success: true, data, requestId: req.requestId };
  }
}
