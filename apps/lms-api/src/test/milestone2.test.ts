import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ConflictException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import * as jwt from 'jsonwebtoken';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AcademicsService } from '../modules/academics/academics.service';
import { ImportsService } from '../modules/imports/imports.service';

describe('Cross-Tenant JWT Guard & RLS Migration Policy Checks', () => {
  const SCHOOL_A_ID = '11111111-1111-4111-8111-111111111111';
  const SCHOOL_B_ID = '22222222-2222-4222-8222-222222222222';

  it('rejects a School A JWT when hitting School B host/slug at JwtAuthGuard', async () => {
    const token = jwt.sign(
      {
        sub: 'usr-a',
        tenantId: SCHOOL_A_ID,
        sessionId: 'ses-a',
        email: 'a@schoola.pk',
        fullName: 'Admin A',
        roles: ['INSTITUTION_ADMIN'],
      },
      process.env.JWT_ACCESS_SECRET ?? 'change-me-access-secret-32-chars-min',
    );
    const guard = new JwtAuthGuard(
      { getAllAndOverride: vi.fn().mockReturnValue(false) } as unknown as Reflector,
      {} as never,
      { get: vi.fn() } as never,
    );

    const ctx = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({
          headers: { authorization: `Bearer ${token}` },
          tenant: { id: SCHOOL_B_ID, slug: 'school-b' },
        }),
      }),
    } as never;

    await expect(guard.canActivate(ctx)).rejects.toThrow(ForbiddenException);
  });

  it('verifies PostgreSQL FORCE ROW LEVEL SECURITY and lms_app NOBYPASSRLS role exist in migrations', () => {
    const m2Sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0002_academic_sis_rls/migration.sql'),
      'utf8',
    );
    for (const table of [
      'campuses',
      'departments',
      'classes',
      'sections',
      'subjects',
      'timetable_slots',
      'students',
      'guardians',
      'enrollments',
    ]) {
      expect(m2Sql).toContain(`'${table}'`);
    }
    expect(m2Sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(m2Sql).toContain('app.current_tenant_id');

    const m3Sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0003_rls_app_role/migration.sql'),
      'utf8',
    );
    expect(m3Sql).toContain('CREATE ROLE lms_app');
    expect(m3Sql).toContain('NOBYPASSRLS');
  });
});

describe('Timetable Conflict Detection & Bulk CSV Dry-Run', () => {
  it('blocks double-booking a teacher on the same day and overlapping time', async () => {
    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          courseOffering: {
            findFirst: vi
              .fn()
              .mockResolvedValue({ id: 'off-2', sectionId: 'sec-b', teacherName: 'Prof. Sajid' }),
          },
          timetableSlot: {
            findMany: vi.fn().mockResolvedValue([
              {
                dayOfWeek: 1,
                startTime: '08:00',
                endTime: '08:45',
                roomName: 'Room 101',
                courseOffering: {
                  sectionId: 'sec-a',
                  teacherName: 'Prof. Sajid',
                  section: { name: 'Grade 9-A' },
                },
              },
            ]),
          },
        }),
      ),
    } as never;

    const service = new AcademicsService(prismaMock, { record: vi.fn() } as never);
    await expect(
      service.createTimetableSlot('ten-1', {
        courseOfferingId: 'off-2',
        dayOfWeek: 1,
        startTime: '08:15',
        endTime: '09:00',
        roomName: 'Room 204',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('validates CSV rows in dry-run preview without mutating DB', async () => {
    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          student: { findMany: vi.fn().mockResolvedValue([{ admissionNo: 'CGS-2026-0118' }]) },
          section: { findMany: vi.fn().mockResolvedValue([{ name: 'A', class: { name: 'Grade 9' } }]) },
        }),
      ),
    } as never;

    const imports = new ImportsService(prismaMock, { record: vi.fn() } as never);
    const csvText = [
      'admission_no,full_name,gender,dob,class_name,section_name,guardian_name,guardian_phone',
      'CGS-2026-0104,Amina Raza,FEMALE,2011-05-12,Grade 9,A,Tariq,+923004128891',
      'CGS-2026-0106,Bilal Ahmed,MALE,2011-04-10,Grade 9,A,Salman,0321-INVALID',
      'CGS-2026-0118,Hamza Siddiqui,MALE,2011-02-01,Grade 9,A,Nadia,+923457710293',
      'CGS-2026-0159,Zainab Tariq,FEMALE,2011-09-20,Grade 9,Z,Tariq,+923015543210',
    ].join('\n');

    const result = await imports.dryRun('ten-1', { entity: 'STUDENTS', csvText });
    expect(result.totalRows).toBe(4);
    expect(result.validCount).toBe(1);
    expect(result.errorCount).toBe(3);
    expect(result.rows[1].error).toContain('Invalid phone format');
    expect(result.rows[2].error).toContain('Duplicate admission_no');
    expect(result.rows[3].error).toContain("Section 'Z' not found");
  });
});
