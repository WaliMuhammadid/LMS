import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { describe, expect, it, vi } from 'vitest';
import { EntitlementGuard } from '../common/guards/entitlement.guard';
import type { AuthenticatedUserContext, ResolvedTenantContext } from '../common/types/request-context';
import { HostelController } from '../modules/hostel/hostel.controller';
import { HostelService } from '../modules/hostel/hostel.service';
import { LibraryController } from '../modules/library/library.controller';
import { LibraryService } from '../modules/library/library.service';
import { ReportsService } from '../modules/reports/reports.service';
import { TransportController } from '../modules/transport/transport.controller';
import { TransportService } from '../modules/transport/transport.service';

const TENANT_ID = '11111111-1111-1111-1111-111111111111';
const STUDENT_USER = '44444444-4444-4444-4444-444444444444';
const ADMIN_USER = '33333333-3333-3333-3333-333333333333';

function makeUser(userId: string, role: string): AuthenticatedUserContext {
  return {
    userId,
    tenantId: TENANT_ID,
    sessionId: 'sess-6b',
    email: `${role.toLowerCase()}@school.edu.pk`,
    fullName: role === 'INSTITUTION_ADMIN' ? 'Tariq Mahmood' : 'Ali Raza',
    roles: [role as AuthenticatedUserContext['roles'][number]],
    permissions: [],
  };
}

describe('Milestone 6 Part 6B Optional Plan-Gated Modules', () => {
  it('returns MODULE_NOT_IN_PLAN from EntitlementGuard when Library, Transport, or Hostel is not in plan', () => {
    const reflector = new Reflector();
    const guard = new EntitlementGuard(reflector);

    const checkController = (controllerClass: unknown, enabledModules: string[]) => {
      const context = {
        getHandler: () => () => undefined,
        getClass: () => controllerClass,
        switchToHttp: () => ({
          getRequest: () => ({
            tenant: {
              id: TENANT_ID,
              enabledModules,
            },
          }),
        }),
      };
      return guard.canActivate(context as never);
    };

    for (const ctrl of [LibraryController, TransportController, HostelController]) {
      try {
        checkController(ctrl, []);
        expect.unreachable('Expected ForbiddenException');
      } catch (err) {
        expect(err).toBeInstanceOf(ForbiddenException);
        expect((err as ForbiddenException).getResponse()).toMatchObject({
          code: 'MODULE_NOT_IN_PLAN',
        });
      }
    }

    expect(checkController(LibraryController, ['LIBRARY'])).toBe(true);
    expect(checkController(TransportController, ['TRANSPORT'])).toBe(true);
    expect(checkController(HostelController, ['HOSTEL'])).toBe(true);
  });

  it('scopes students to only their own library loans, transport assignment, and hostel room/passes', async () => {
    const libraryLoanSpy = vi.fn(async () => []);
    const transportSpy = vi.fn(async () => []);
    const hostelAllocSpy = vi.fn(async () => []);
    const hostelPassSpy = vi.fn(async () => []);

    const mockTx = {
      libraryLoan: { findMany: libraryLoanSpy },
      transportAssignment: { findMany: transportSpy },
      hostelAllocation: { findMany: hostelAllocSpy },
      hostelGatePass: { findMany: hostelPassSpy },
    };
    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const student = makeUser(STUDENT_USER, 'STUDENT');

    await new LibraryService(mockPrisma as never, mockAudit as never).listLoans(TENANT_ID, student);
    expect(libraryLoanSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { tenantId: TENANT_ID, borrowerUserId: STUDENT_USER },
      }),
    );

    await new TransportService(mockPrisma as never, mockAudit as never).listAssignments(
      TENANT_ID,
      student,
    );
    expect(transportSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { tenantId: TENANT_ID, userId: STUDENT_USER },
      }),
    );

    const hostel = new HostelService(mockPrisma as never, mockAudit as never);
    await hostel.listAllocations(TENANT_ID, student);
    expect(hostelAllocSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { tenantId: TENANT_ID, studentUserId: STUDENT_USER },
      }),
    );

    await hostel.listGatePasses(TENANT_ID, student);
    expect(hostelPassSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { tenantId: TENANT_ID, studentUserId: STUDENT_USER },
      }),
    );
  });

  it('notifies parents idempotently ONLY on hostel gate-pass approval/rejection and writes audit logs', async () => {
    let passState = {
      id: 'gp-1',
      tenantId: TENANT_ID,
      studentId: 'stu-1',
      studentUserId: STUDENT_USER,
      studentName: 'Ali Raza',
      roomLabel: 'Iqbal Hall Rm 204',
      leaveWindow: 'Fri 16:00 - Sun 19:00',
      reason: 'Weekend home visit',
      status: 'PENDING' as 'PENDING' | 'APPROVED' | 'REJECTED',
      decidedByUserId: null as string | null,
      decidedByName: null as string | null,
      decidedAt: null as Date | null,
      reviewNotes: null as string | null,
      parentNotifiedAt: null as Date | null,
    };

    const mockTx = {
      hostelAllocation: {
        findFirst: vi.fn(async () => ({
          studentId: 'stu-1',
          studentUserId: STUDENT_USER,
          studentName: 'Ali Raza',
          room: { roomNumber: '204', building: { name: 'Iqbal Hall' } },
        })),
      },
      hostelGatePass: {
        create: vi.fn(async () => passState),
        findFirst: vi.fn(async () => passState),
        update: vi.fn(async ({ data }: { data: Partial<typeof passState> }) => {
          passState = { ...passState, ...data };
          return passState;
        }),
      },
    };
    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const hostel = new HostelService(mockPrisma as never, mockAudit as never);
    const admin = makeUser(ADMIN_USER, 'INSTITUTION_ADMIN');

    // Requesting a gate pass does NOT notify parents yet
    const created = await hostel.requestGatePass(TENANT_ID, admin, {
      studentId: '55555555-5555-5555-5555-555555555555',
      leaveWindow: 'Fri 16:00 - Sun 19:00',
      reason: 'Weekend home visit',
    });
    expect(created.parentNotifiedAt).toBeNull();
    expect(mockAudit.record).not.toHaveBeenCalledWith(
      expect.objectContaining({ action: 'HOSTEL_GATE_PASS_PARENT_NOTIFIED' }),
    );

    // Approving notifies parent once and logs who decided and when
    const approved = await hostel.reviewGatePass(TENANT_ID, admin, 'gp-1', {
      decision: 'APPROVED',
      reviewNotes: 'Verified with guardian',
    });
    expect(approved.status).toBe('APPROVED');
    expect(approved.decidedByName).toBe('Tariq Mahmood');
    expect(approved.parentNotifiedAt).not.toBeNull();
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'HOSTEL_GATE_PASS_PARENT_NOTIFIED' }),
    );

    // Re-reviewing is rejected (idempotent parent notification)
    await expect(
      hostel.reviewGatePass(TENANT_ID, admin, 'gp-1', {
        decision: 'REJECTED',
        reviewNotes: 'Duplicate attempt',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('includes enabled optional modules and per-module usage in daily usage sync report', async () => {
    const mockTx = {
      student: { count: vi.fn(async () => 120) },
      staffProfile: { count: vi.fn(async () => 15) },
      libraryLoan: { count: vi.fn(async () => 42) },
      transportAssignment: { count: vi.fn(async () => 35) },
      hostelAllocation: { count: vi.fn(async () => 18) },
      websiteUsageSyncLog: {
        upsert: vi.fn(async ({ create }: { create: Record<string, unknown> }) => ({
          id: 'sync-1',
          ...create,
          syncedAt: new Date(),
        })),
      },
    };
    const mockPrisma = {
      tenant: { findUnique: vi.fn(async () => ({ subscriptionId: 'sub-6b' })) },
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const reports = new ReportsService(mockPrisma as never, mockAudit as never);
    const tenant: ResolvedTenantContext = {
      id: TENANT_ID,
      slug: 'crescent',
      name: 'Crescent Grammar School',
      academicMode: 'K12_SCHOOL',
      status: 'ACTIVE',
      planCode: 'GROWTH',
      enabledModules: ['LIBRARY', 'HOSTEL'],
      defaultLocale: 'en',
    };

    const syncResult = await reports.syncUsageToWebsite(tenant, makeUser(ADMIN_USER, 'INSTITUTION_ADMIN'));
    expect(syncResult.enabledModules).toEqual(['LIBRARY', 'HOSTEL']);
    expect(syncResult.optionalModuleUsage).toEqual({
      LIBRARY: 42,
      TRANSPORT: 0,
      HOSTEL: 18,
    });
  });
});
