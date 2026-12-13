import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { loadEnv } from '../config/env';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: Redis | null;
  private readonly memoryFallback = new Map<string, { value: string; expiresAt: number }>();

  constructor() {
    const env = loadEnv();
    if (process.env.SKIP_REDIS_CONNECT === 'true') {
      this.client = null;
    } else {
      this.client = new Redis(env.REDIS_URL, {
        maxRetriesPerRequest: null,
        lazyConnect: true,
      });
    }
  }

  /**
   * Returns the underlying ioredis client when connected, or null in memory-fallback mode.
   */
  getRawClient(): Redis | null {
    return this.client;
  }

  /**
   * Reads a string value from Redis or the in-memory fallback map.
   */
  async get(key: string): Promise<string | null> {
    if (!this.client) {
      const entry = this.memoryFallback.get(key);
      if (!entry || entry.expiresAt < Date.now()) {
        this.memoryFallback.delete(key);
        return null;
      }
      return entry.value;
    }
    return this.client.get(key);
  }

  /**
   * Writes a string value with a TTL in seconds.
   */
  async setEx(key: string, ttlSeconds: number, value: string): Promise<void> {
    if (!this.client) {
      this.memoryFallback.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
      return;
    }
    await this.client.setex(key, ttlSeconds, value);
  }

  /**
   * Deletes one or more keys from Redis or memory fallback.
   */
  async del(key: string): Promise<void> {
    if (!this.client) {
      this.memoryFallback.delete(key);
      return;
    }
    await this.client.del(key);
  }

  async onModuleDestroy(): Promise<void> {
    if (this.client) {
      await this.client.quit();
    }
  }
}
