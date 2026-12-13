import { BadRequestException, Injectable } from '@nestjs/common';
import { authenticator } from 'otplib';
import { createHash, randomBytes } from 'node:crypto';
import { TokenPurpose } from '@prisma/client';
import { decryptField, encryptField } from '@lms/shared/server';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TotpService {
  private readonly env = loadEnv();

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Generates a TOTP secret (encrypted at rest) and an otpauth URI for QR setup.
   */
  async setup(tenantId: string, userId: string, accountLabel: string, issuerName: string) {
    const secret = authenticator.generateSecret();
    const secretEnc = encryptField(secret, this.env.FIELD_ENCRYPTION_KEY);
    const otpauthUrl = authenticator.keyuri(accountLabel, issuerName, secret);

    await this.prisma.withTenant(tenantId, async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { twoFaSecretEnc: secretEnc },
      });
    });

    return { otpauthUrl, manualSecret: secret };
  }

  /**
   * Verifies the initial TOTP code, enables 2FA on the user, and generates 8 backup codes.
   */
  async confirmEnable(tenantId: string, userId: string, code: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user?.twoFaSecretEnc) {
        throw new BadRequestException({ code: 'TWO_FA_NOT_INITIALIZED', message: 'Run 2FA setup first.' });
      }
      const secret = decryptField(user.twoFaSecretEnc, this.env.FIELD_ENCRYPTION_KEY);
      if (!authenticator.check(code, secret)) {
        throw new BadRequestException({ code: 'INVALID_TWO_FA_CODE', message: 'Invalid authenticator code.' });
      }

      const backupCodes = Array.from({ length: 8 }, () => randomBytes(4).toString('hex').toUpperCase());
      const expiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

      await tx.authToken.deleteMany({
        where: { tenantId, userId, purpose: TokenPurpose.TWO_FA_BACKUP },
      });

      await tx.authToken.createMany({
        data: backupCodes.map((raw) => ({
          tenantId,
          userId,
          purpose: TokenPurpose.TWO_FA_BACKUP,
          tokenHash: createHash('sha256').update(raw).digest('hex'),
          expiresAt,
        })),
      });

      await tx.user.update({ where: { id: userId }, data: { twoFaEnabled: true } });
      return { enabled: true, backupCodes };
    });
  }

  /**
   * Validates either a 6-digit TOTP code or a single-use backup recovery code.
   */
  async verifyChallengeCode(tenantId: string, userId: string, code: string): Promise<boolean> {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId } });
      if (!user?.twoFaSecretEnc) {
        return false;
      }

      const secret = decryptField(user.twoFaSecretEnc, this.env.FIELD_ENCRYPTION_KEY);
      if (/^\d{6}$/.test(code) && authenticator.check(code, secret)) {
        return true;
      }

      const backupHash = createHash('sha256').update(code.trim().toUpperCase()).digest('hex');
      const tokenRow = await tx.authToken.findFirst({
        where: {
          tenantId,
          userId,
          purpose: TokenPurpose.TWO_FA_BACKUP,
          tokenHash: backupHash,
          usedAt: null,
          expiresAt: { gt: new Date() },
        },
      });
      if (!tokenRow) {
        return false;
      }
      await tx.authToken.update({ where: { id: tokenRow.id }, data: { usedAt: new Date() } });
      return true;
    });
  }
}
