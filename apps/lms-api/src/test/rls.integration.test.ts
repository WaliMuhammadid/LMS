import { execSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { Gender } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

describe('Real PostgreSQL RLS Isolation Integration Test', () => {
  let container: StartedPostgreSqlContainer | null = null;
  let prisma: PrismaService;

  beforeAll(async () => {
    let dbUrl = process.env.INTEGRATION_DATABASE_URL;
    if (!dbUrl) {
      container = await new PostgreSqlContainer('postgres:16-alpine')
        .withDatabase('lms_rls_test')
        .withUsername('lms_user')
        .withPassword('lms_pass')
        .start();
      dbUrl = container.getConnectionUri();
    }

    process.env.DATABASE_URL = dbUrl;
    process.env.SKIP_DB_CONNECT = 'false';

    execSync('npx prisma migrate deploy --schema=prisma/schema.prisma', {
      env: { ...process.env, DATABASE_URL: dbUrl },
      stdio: 'inherit',
    });

    prisma = new PrismaService();
    await prisma.$connect();
  }, 120_000);

  afterAll(async () => {
    if (prisma) {
      await prisma.$disconnect();
    }
    if (container) {
      await container.stop();
    }
  });

  it('proves School A cannot read School B students even with NO tenant_id filter in the query', async () => {
    const schoolAId = randomUUID();
    const schoolBId = randomUUID();
    const studentAId = randomUUID();
    const studentBId = randomUUID();

    // Seed two isolated institutions and one student in each
    await prisma.withSystemBypass(async (tx) => {
      await tx.tenant.createMany({
        data: [
          {
            id: schoolAId,
            subscriptionId: randomUUID(),
            slug: `school-a-${schoolAId.slice(0, 6)}`,
            name: 'School A',
          },
          {
            id: schoolBId,
            subscriptionId: randomUUID(),
            slug: `school-b-${schoolBId.slice(0, 6)}`,
            name: 'School B',
          },
        ],
      });

      await tx.student.createMany({
        data: [
          {
            id: studentAId,
            tenantId: schoolAId,
            admissionNo: `A-${schoolAId.slice(0, 6)}`,
            fullName: 'Ali Raza (School A)',
            dob: new Date('2010-05-01'),
            gender: Gender.MALE,
            admissionDate: new Date(),
            qrCodeToken: `qr-a-${schoolAId.slice(0, 6)}`,
          },
          {
            id: studentBId,
            tenantId: schoolBId,
            admissionNo: `B-${schoolBId.slice(0, 6)}`,
            fullName: 'Hamza Tariq (School B)',
            dob: new Date('2010-06-01'),
            gender: Gender.MALE,
            admissionDate: new Date(),
            qrCodeToken: `qr-b-${schoolBId.slice(0, 6)}`,
          },
        ],
      });
    });

    // Execute completely UNFILTERED queries inside School A's RLS context
    const { ormStudents, rawStudents, directLookupB } = await prisma.withTenant(
      schoolAId,
      async (tx) => {
        const ormRows = await tx.student.findMany();
        const rawRows = await tx.$queryRawUnsafe<Array<{ id: string; tenant_id: string; full_name: string }>>(
          'SELECT id, tenant_id, full_name FROM students',
        );
        const lookupB = await tx.student.findUnique({ where: { id: studentBId } });
        return { ormStudents: ormRows, rawStudents: rawRows, directLookupB: lookupB };
      },
    );

    expect(ormStudents.some((s) => s.id === studentAId)).toBe(true);
    expect(ormStudents.some((s) => s.tenantId === schoolBId || s.id === studentBId)).toBe(false);

    expect(rawStudents.some((s) => s.id === studentAId)).toBe(true);
    expect(rawStudents.some((s) => s.tenant_id === schoolBId || s.id === studentBId)).toBe(false);

    expect(directLookupB).toBeNull();
  });
});
