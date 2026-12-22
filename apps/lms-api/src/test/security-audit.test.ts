import { HttpException, HttpStatus } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { RateLimitMiddleware } from '../common/middleware/rate-limit.middleware';

function mockResponse() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown = null;
  return {
    headers,
    getStatus: () => statusCode,
    getBody: () => body,
    setHeader: (k: string, v: string) => {
      headers[k] = v;
    },
    status: (code: number) => {
      statusCode = code;
      return {
        json: (payload: unknown) => {
          body = payload;
        },
      };
    },
  };
}

describe('Security Audit: Rate Limiting, DoS Protection & Error Hygiene', () => {
  it('blocks excessive auth requests from the same IP with 429 RATE_LIMIT_EXCEEDED', async () => {
    const middleware = new RateLimitMiddleware({
      getRawClient: () => null,
    } as never);

    const res = mockResponse();
    const next = vi.fn();
    const req = {
      path: '/api/v1/auth/login',
      ip: '203.0.113.55',
      headers: {},
    };

    for (let i = 0; i < 20; i++) {
      await middleware.use(req as never, res as never, next);
    }
    expect(next).toHaveBeenCalledTimes(20);

    await expect(
      middleware.use(req as never, res as never, next),
    ).rejects.toMatchObject({
      status: HttpStatus.TOO_MANY_REQUESTS,
    });
    expect(res.headers['Retry-After']).toBe('60');
  });

  it('never leaks stack traces or internal SQL details on 500 errors', () => {
    const filter = new HttpExceptionFilter();
    const res = mockResponse();
    const host = {
      switchToHttp: () => ({
        getResponse: () => res,
        getRequest: () => ({ requestId: 'req_sec_test' }),
      }),
    };

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    filter.catch(new Error('SELECT * FROM users WHERE password_hash = ...'), host as never);
    consoleSpy.mockRestore();

    expect(res.getStatus()).toBe(500);
    expect(res.getBody()).toEqual({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred.' },
      requestId: 'req_sec_test',
    });
  });

  it('allows health probes without rate-limit interference', async () => {
    const middleware = new RateLimitMiddleware({
      getRawClient: () => null,
    } as never);
    const res = mockResponse();
    const next = vi.fn();
    await middleware.use(
      { path: '/api/v1/health', ip: '127.0.0.1', headers: {} } as never,
      res as never,
      next,
    );
    expect(next).toHaveBeenCalledTimes(1);
  });
});
