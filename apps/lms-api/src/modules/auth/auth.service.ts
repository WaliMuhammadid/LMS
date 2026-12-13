import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import * as jwt from 'jsonwebtoken';
import { createHash, randomBytes, randomInt, randomUUID } from 'node:crypto';
import { TokenPurpose, UserStatus } from '@prisma/client';
import type {
  LoginDto,
  OtpRequestDto,
  OtpVerifyDto,
  SetPasswordDto,
  SystemRoleCode,
  TwoFactorVerifyDto,
} from '@lms/shared';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';
import { TotpService } from './totp.service';

@Injectable()
export class AuthService {
  private readonly env = loadEnv();

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly audit: AuditService,
    private readonly totp: TotpService,
  ) {}

  /**
   * Authenticates a tenant user via email or phone + password, enforcing brute-force
   * lockouts and issuing either session tokens or a 2FA challenge.
   */
  async login(tenantId: string, dto: LoginDto, meta: { ip?: string; userAgent?: string }) {
    const user = await this.prisma.withTenant(tenantId, async (tx) => {
      const found =
        dto.identifierType === 'EMAIL'
          ? await tx.user.findUnique({
              where: { tenantId_email: { tenantId, email: dto.email!.toLowerCase() } },
              include: { userRoles: { include: { role: true } } },
            })
          : await tx.user.findUnique({
              where: { tenantId_phone: { tenantId, phone: dto.phone! } },
              include: { userRoles: { include: { role: true } } },
            });

      if (!found || !found.passwordHash) {
        throw new UnauthorizedException({
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email/phone or password.',
        });
      }

      if (found.lockedUntil && found.lockedUntil > new Date()) {
        throw new ForbiddenException({
          code: 'ACCOUNT_LOCKED',
          message: 'Account temporarily locked due to repeated failed attempts.',
        });
      }

      if (found.status !== UserStatus.ACTIVE) {
        throw new ForbiddenException({
          code: 'ACCOUNT_INACTIVE',
          message: 'Account is not active. Complete password setup or contact admin.',
        });
      }

      const valid = await argon2.verify(found.passwordHash, dto.password);
      if (!valid) {
        const attempts = found.failedAttempts + 1;
        const lockedUntil = attempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null;
        await tx.user.update({
          where: { id: found.id },
          data: { failedAttempts: attempts, lockedUntil },
        });
        throw new UnauthorizedException({
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email/phone or password.',
        });
      }

      await tx.user.update({
        where: { id: found.id },
        data: { failedAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
      });

      return found;
    });

    if (user.twoFaEnabled) {
      const challengeToken = randomBytes(24).toString('hex');
      await this.redis.setEx(
        `auth:2fa:${challengeToken}`,
        300,
        JSON.stringify({ tenantId, userId: user.id }),
      );
      return { requiresTwoFactor: true, challengeToken };
    }

    const roles = user.userRoles.map((ur) => ur.role.code as SystemRoleCode);
    const tokens = await this.createSessionTokens(tenantId, user.id, user.email, user.fullName, roles, meta);
    await this.audit.record({
      tenantId,
      actorUserId: user.id,
      actorRole: roles[0] ?? null,
      action: 'LOGIN_SUCCEEDED',
      entityType: 'User',
      entityId: user.id,
      ipAddress: meta.ip,
      userAgent: meta.userAgent,
    });
    return { requiresTwoFactor: false, ...tokens };
  }

  /**
   * Generates and stores a 6-digit OTP token for Email or SMS login.
   */
  async requestOtp(tenantId: string, dto: OtpRequestDto) {
    const code = String(randomInt(100000, 999999));
    const codeHash = createHash('sha256').update(code).digest('hex');

    await this.prisma.withTenant(tenantId, async (tx) => {
      const user =
        dto.channel === 'EMAIL'
          ? await tx.user.findUnique({
              where: { tenantId_email: { tenantId, email: dto.destination.toLowerCase() } },
            })
          : await tx.user.findUnique({
              where: { tenantId_phone: { tenantId, phone: dto.destination } },
            });

      if (!user) {
        return;
      }

      await tx.authToken.create({
        data: {
          tenantId,
          userId: user.id,
          purpose: TokenPurpose.LOGIN_OTP,
          tokenHash: codeHash,
          expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      });
    });

    return {
      sent: true,
      expiresInSeconds: 600,
      devOtpPreview: this.env.NODE_ENV !== 'production' ? code : undefined,
    };
  }

  /**
   * Verifies a 6-digit login OTP and issues JWT + refresh session tokens.
   */
  async verifyOtp(tenantId: string, dto: OtpVerifyDto, meta: { ip?: string; userAgent?: string }) {
    const codeHash = createHash('sha256').update(dto.code).digest('hex');
    const user = await this.prisma.withTenant(tenantId, async (tx) => {
      const found =
        dto.channel === 'EMAIL'
          ? await tx.user.findUnique({
              where: { tenantId_email: { tenantId, email: dto.destination.toLowerCase() } },
              include: { userRoles: { include: { role: true } } },
            })
          : await tx.user.findUnique({
              where: { tenantId_phone: { tenantId, phone: dto.destination } },
              include: { userRoles: { include: { role: true } } },
            });

      if (!found) {
        throw new UnauthorizedException({ code: 'INVALID_OTP', message: 'Invalid or expired OTP.' });
      }

      const tokenRow = await tx.authToken.findFirst({
        where: {
          tenantId,
          userId: found.id,
          purpose: TokenPurpose.LOGIN_OTP,
          tokenHash: codeHash,
          usedAt: null,
          expiresAt: { gt: new Date() },
        },
      });

      if (!tokenRow) {
        throw new UnauthorizedException({ code: 'INVALID_OTP', message: 'Invalid or expired OTP.' });
      }

      await tx.authToken.update({ where: { id: tokenRow.id }, data: { usedAt: new Date() } });
      await tx.user.update({ where: { id: found.id }, data: { lastLoginAt: new Date() } });
      return found;
    });

    const roles = user.userRoles.map((ur) => ur.role.code as SystemRoleCode);
    return this.createSessionTokens(tenantId, user.id, user.email, user.fullName, roles, meta);
  }

  /**
   * Consumes a single-use SET_PASSWORD or RESET_PASSWORD token and activates the user.
   */
  async consumePasswordToken(
    tenantId: string,
    purpose: TokenPurpose,
    dto: SetPasswordDto,
  ) {
    const tokenHash = createHash('sha256').update(dto.token).digest('hex');
    const passwordHash = await argon2.hash(dto.password);

    const user = await this.prisma.withTenant(tenantId, async (tx) => {
      const row = await tx.authToken.findFirst({
        where: {
          tenantId,
          purpose,
          tokenHash,
          usedAt: null,
          expiresAt: { gt: new Date() },
        },
      });
      if (!row) {
        throw new BadRequestException({
          code: 'INVALID_OR_EXPIRED_TOKEN',
          message: 'Password token is invalid or has expired.',
        });
      }

      await tx.authToken.update({ where: { id: row.id }, data: { usedAt: new Date() } });
      return tx.user.update({
        where: { id: row.userId },
        data: { passwordHash, status: UserStatus.ACTIVE, failedAttempts: 0, lockedUntil: null },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: user.id,
      action: purpose === TokenPurpose.SET_PASSWORD ? 'ONBOARDING_PASSWORD_SET' : 'PASSWORD_RESET',
      entityType: 'User',
      entityId: user.id,
    });
    return { activated: true, email: user.email };
  }

  /**
   * Completes a pending 2FA challenge and issues active session tokens.
   */
  async verifyTwoFactorChallenge(dto: TwoFactorVerifyDto, meta: { ip?: string; userAgent?: string }) {
    const raw = await this.redis.get(`auth:2fa:${dto.challengeToken}`);
    if (!raw) {
      throw new UnauthorizedException({
        code: 'CHALLENGE_EXPIRED',
        message: '2FA challenge has expired. Please log in again.',
      });
    }

    const { tenantId, userId } = JSON.parse(raw) as { tenantId: string; userId: string };
    const ok = await this.totp.verifyChallengeCode(tenantId, userId, dto.code);
    if (!ok) {
      throw new UnauthorizedException({ code: 'INVALID_TWO_FA_CODE', message: 'Invalid 2FA code.' });
    }

    await this.redis.del(`auth:2fa:${dto.challengeToken}`);
    const user = await this.prisma.withTenant(tenantId, (tx) =>
      tx.user.findUniqueOrThrow({
        where: { id: userId },
        include: { userRoles: { include: { role: true } } },
      }),
    );

    const roles = user.userRoles.map((ur) => ur.role.code as SystemRoleCode);
    return this.createSessionTokens(tenantId, user.id, user.email, user.fullName, roles, {
      ...meta,
      trustedDays: dto.trustDevice ? 30 : 0,
    });
  }

  /**
   * Lists active non-revoked sessions for the signed-in user.
   */
  async listSessions(tenantId: string, userId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.userSession.findMany({
        where: { tenantId, userId, revokedAt: null, expiresAt: { gt: new Date() } },
        select: { id: true, deviceInfo: true, ipAddress: true, createdAt: true, expiresAt: true },
        orderBy: { createdAt: 'desc' },
      }),
    );
  }

  /**
   * Revokes a user session and blocks its JWT immediately in Redis.
   */
  async revokeSession(tenantId: string, userId: string, sessionId: string) {
    await this.prisma.withTenant(tenantId, (tx) =>
      tx.userSession.updateMany({
        where: { id: sessionId, tenantId, userId },
        data: { revokedAt: new Date() },
      }),
    );
    await this.redis.setEx(`session:revoked:${sessionId}`, 900, '1');
    return { revoked: true };
  }

  private async createSessionTokens(
    tenantId: string,
    userId: string,
    email: string | null,
    fullName: string,
    roles: SystemRoleCode[],
    meta: { ip?: string; userAgent?: string; trustedDays?: number },
  ) {
    const refreshSecret = randomBytes(32).toString('hex');
    const refreshTokenHash = createHash('sha256').update(refreshSecret).digest('hex');
    const familyId = randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const trustedUntil = meta.trustedDays
      ? new Date(Date.now() + meta.trustedDays * 24 * 60 * 60 * 1000)
      : null;

    const session = await this.prisma.withTenant(tenantId, (tx) =>
      tx.userSession.create({
        data: {
          tenantId,
          userId,
          refreshTokenHash,
          familyId,
          deviceInfo: meta.userAgent?.slice(0, 250) ?? null,
          ipAddress: meta.ip ?? null,
          trustedUntil,
          expiresAt,
        },
      }),
    );

    const accessToken = jwt.sign(
      { sub: userId, tenantId, sessionId: session.id, email, fullName, roles },
      this.env.JWT_ACCESS_SECRET,
      { expiresIn: this.env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions['expiresIn'] },
    );

    return {
      accessToken,
      refreshToken: `${session.id}.${refreshSecret}`,
      user: { id: userId, tenantId, email, fullName, roles },
    };
  }
}
