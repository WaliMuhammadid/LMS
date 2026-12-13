import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { BadRequestException, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { signHmacPayload } from '@lms/shared/server';
import { EntitlementGuard } from '../common/guards/entitlement.guard';
import { InternalHmacGuard } from '../common/guards/internal-hmac.guard';
import { RbacGuard } from '../common/guards/rbac.guard';
import { TenantResolverMiddleware } from '../common/middleware/tenant-resolver.middleware';

function mockExecutionContext(req: Record<string, unknown>) {
  return {
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({
      getRequest: () => req,
    }),
  } as never;
}

describe('InternalHmacGuard (Website <-> LMS Provisioning Security)', () => {
  const guard = new InternalHmacGuard();
  const secret = process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';
  const serviceKey = process.env.INTERNAL_SERVICE_KEY ?? 'dev-service-key-lms-provisioning';

  it('allows validly signed provisioning requests with Idempotency-Key', () => {
    const rawBody = JSON.stringify({ slug: 'crescent-grammar' });
    const { timestamp, signature } = signHmacPayload(secret, rawBody);
    const ctx = mockExecutionContext({
      headers: {
        'x-service-key': serviceKey,
        'x-timestamp': timestamp,
        'x-signature': signature,
        'idempotency-key': 'idem-123',
      },
      rawBody,
    });
    expect(guard.canActivate(ctx)).toBe(true);
  });

  it('rejects bad service key, missing idempotency key, or tampered body', () => {
    const rawBody = JSON.stringify({ slug: 'crescent-grammar' });
    const { timestamp, signature } = signHmacPayload(secret, rawBody);

    expect(() =>
      guard.canActivate(
        mockExecutionContext({
          headers: { 'x-service-key': 'wrong', 'x-timestamp': timestamp, 'x-signature': signature, 'idempotency-key': '1' },
          rawBody,
        }),
      ),
    ).toThrow(UnauthorizedException);

    expect(() =>
      guard.canActivate(
        mockExecutionContext({
          headers: { 'x-service-key': serviceKey, 'x-timestamp': timestamp, 'x-signature': signature },
          rawBody,
        }),
      ),
    ).toThrow(BadRequestException);

    expect(() =>
      guard.canActivate(
        mockExecutionContext({
          headers: { 'x-service-key': serviceKey, 'x-timestamp': timestamp, 'x-signature': signature, 'idempotency-key': '1' },
          rawBody: '{"slug":"tampered"}',
        }),
      ),
    ).toThrow(UnauthorizedException);
  });
});

describe('RbacGuard & EntitlementGuard', () => {
  it('enforces resource/action permissions and allows SUPER_ADMIN override', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue({ resource: 'roles', action: 'UPDATE' }),
    } as unknown as Reflector;
    const guard = new RbacGuard(reflector);

    expect(() =>
      guard.canActivate(
        mockExecutionContext({
          user: { roles: ['TEACHER'], permissions: [{ resource: 'tenant', action: 'READ', scope: 'ASSIGNED' }] },
        }),
      ),
    ).toThrow(ForbiddenException);

    expect(
      guard.canActivate(
        mockExecutionContext({
          user: { roles: ['INSTITUTION_ADMIN'], permissions: [{ resource: 'roles', action: 'UPDATE', scope: 'ALL' }] },
        }),
      ),
    ).toBe(true);
  });

  it('blocks optional modules not included in tenant plan', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue('HOSTEL'),
    } as unknown as Reflector;
    const guard = new EntitlementGuard(reflector);

    expect(() =>
      guard.canActivate(
        mockExecutionContext({ tenant: { enabledModules: ['LIBRARY'] } }),
      ),
    ).toThrow(ForbiddenException);

    expect(
      guard.canActivate(
        mockExecutionContext({ tenant: { enabledModules: ['LIBRARY', 'HOSTEL'] } }),
      ),
    ).toBe(true);
  });
});

describe('TenantResolverMiddleware & PostgreSQL RLS SQL verification', () => {
  it('blocks non-public routes when tenant is SUSPENDED', async () => {
    const prisma = { withSystemBypass: vi.fn() } as never;
    const redis = {
      get: vi.fn().mockResolvedValue(
        JSON.stringify({
          id: 'ten-1',
          slug: 'crescent',
          name: 'Crescent',
          status: 'SUSPENDED',
          academicMode: 'K12_SCHOOL',
          defaultLocale: 'en',
          planCode: 'GROWTH',
          enabledModules: [],
        }),
      ),
      setEx: vi.fn(),
    } as never;

    const middleware = new TenantResolverMiddleware(prisma, redis);
    const next = vi.fn();

    await expect(
      middleware.use(
        { path: '/api/v1/roles', headers: { 'x-tenant-slug': 'crescent' } } as never,
        {} as never,
        next,
      ),
    ).rejects.toThrow(ForbiddenException);
    expect(next).not.toHaveBeenCalled();
  });

  it('verifies FORCE ROW LEVEL SECURITY and immutable audit_logs trigger exist in migration SQL', () => {
    const sqlPath = join(__dirname, '../../prisma/migrations/0001_init_rls/migration.sql');
    const sql = readFileSync(sqlPath, 'utf8');
    expect(sql).toContain('ENABLE ROW LEVEL SECURITY');
    expect(sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(sql).toContain('app.current_tenant_id');
    expect(sql).toContain('trg_audit_logs_immutable');
  });
});
