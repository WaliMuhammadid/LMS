import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { RedisService } from '../../redis/redis.service';

interface MemoryBucket {
  count: number;
  resetAt: number;
}

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  private readonly fallbackBuckets = new Map<string, MemoryBucket>();

  constructor(private readonly redis: RedisService) {}

  async use(req: Request, res: Response, next: NextFunction): Promise<void> {
    if (req.path === '/api/v1/health' || req.path === '/api/v1/health/ready') {
      return next();
    }

    const ip =
      (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';

    const isAuthOrSensitive =
      req.path.startsWith('/api/v1/auth/login') ||
      req.path.startsWith('/api/v1/auth/otp') ||
      req.path.startsWith('/api/v1/auth/password') ||
      req.path.startsWith('/api/v1/auth/2fa');

    const limit = isAuthOrSensitive ? 20 : 120;
    const windowSeconds = 60;
    const bucketKey = `rl:${isAuthOrSensitive ? 'auth' : 'api'}:${ip}`;

    let count = 0;
    const rawRedis = this.redis.getRawClient();
    if (rawRedis) {
      try {
        count = await rawRedis.incr(bucketKey);
        if (count === 1) {
          await rawRedis.expire(bucketKey, windowSeconds);
        }
      } catch {
        count = this.incrementMemory(bucketKey, windowSeconds);
      }
    } else {
      count = this.incrementMemory(bucketKey, windowSeconds);
    }

    res.setHeader('X-RateLimit-Limit', String(limit));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, limit - count)));

    if (count > limit) {
      res.setHeader('Retry-After', String(windowSeconds));
      throw new HttpException(
        {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many requests. Please slow down and try again shortly.',
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    next();
  }

  private incrementMemory(key: string, windowSeconds: number): number {
    const now = Date.now();
    const existing = this.fallbackBuckets.get(key);
    if (!existing || existing.resetAt <= now) {
      this.fallbackBuckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
      return 1;
    }
    existing.count += 1;
    return existing.count;
  }
}
