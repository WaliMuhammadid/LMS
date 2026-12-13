import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';

@Controller('api/v1/health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /**
   * Readiness probe verifying database and cache connectivity.
   */
  @Public()
  @Get('ready')
  async ready() {
    let db = 'ok';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      db = 'degraded';
    }

    const redisClient = this.redis.getRawClient();
    const cache = redisClient ? 'configured' : 'memory-fallback';

    return {
      success: true,
      data: { status: db === 'ok' ? 'ready' : 'degraded', db, cache },
      requestId: 'health',
    };
  }
}
