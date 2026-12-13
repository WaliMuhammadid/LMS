import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual } from 'node:crypto';
import { verifyHmacSignature } from '@lms/shared/server';
import { loadEnv } from '../../config/env';
import type { LmsRequest } from '../types/request-context';

@Injectable()
export class InternalHmacGuard implements CanActivate {
  private readonly env = loadEnv();

  /**
   * Verifies X-Service-Key, X-Timestamp, X-Signature (HMAC-SHA256), and Idempotency-Key
   * on server-to-server internal provisioning endpoints.
   */
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<LmsRequest>();
    const serviceKey = (req.headers['x-service-key'] as string) ?? '';
    const timestamp = (req.headers['x-timestamp'] as string) ?? '';
    const signature = (req.headers['x-signature'] as string) ?? '';
    const idempotencyKey = (req.headers['idempotency-key'] as string) ?? '';

    if (!this.constantTimeEquals(serviceKey, this.env.INTERNAL_SERVICE_KEY)) {
      throw new UnauthorizedException({
        code: 'INVALID_SERVICE_KEY',
        message: 'Invalid internal service key.',
      });
    }

    if (!idempotencyKey) {
      throw new BadRequestException({
        code: 'MISSING_IDEMPOTENCY_KEY',
        message: 'Idempotency-Key header is required.',
      });
    }

    const rawBody = req.rawBody ?? JSON.stringify(req.body ?? {});
    const isValid = verifyHmacSignature({
      secret: this.env.INTERNAL_HMAC_SECRET,
      rawBody,
      timestamp,
      signature,
      maxSkewSeconds: 300,
    });

    if (!isValid) {
      throw new UnauthorizedException({
        code: 'INVALID_HMAC_SIGNATURE',
        message: 'HMAC signature verification failed or timestamp expired.',
      });
    }

    return true;
  }

  private constantTimeEquals(a: string, b: string): boolean {
    const bufA = Buffer.from(a, 'utf8');
    const bufB = Buffer.from(b, 'utf8');
    return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
  }
}
