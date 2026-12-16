import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import {
  formatPaisaAsPkr,
  maskBankAccount,
  type CreateBackupExportDto,
  type GenerateReportDto,
  type OptionalModule,
} from '@lms/shared';
import { signHmacPayload } from '@lms/shared/server';
import type { AuthenticatedUserContext, ResolvedTenantContext } from '../../common/types/request-context';
import { encryptBackupBuffer } from '../../common/utils/crypto-vault';
import { buildSimplePdf } from '../../common/utils/pdf-builder';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

const PLAN_GATED_REPORTS: Partial<Record<GenerateReportDto['reportType'], OptionalModule>> = {
  LIBRARY_ANALYTICS: 'LIBRARY',
  TRANSPORT_ANALYTICS: 'TRANSPORT',
};

@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  private buildSpreadsheetXml(title: string, headers: string[], rows: string[][]): Buffer {
    const esc = (v: string) =>
      v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const rowXml = (cells: string[]) =>
      `<Row>${cells.map((c) => `<Cell><Data ss:Type="String">${esc(c)}</Data></Cell>`).join('')}</Row>`;

    const xml = [
      '<?xml version="1.0"?>',
      '<?mso-application progid="Excel.Sheet"?>',
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">',
      `<Worksheet ss:Name="${esc(title.slice(0, 30))}">`,
      '<Table>',
      rowXml(headers),
      ...rows.map(rowXml),
      '</Table>',
      '</Worksheet>',
      '</Workbook>',
    ].join('\n');
    return Buffer.from(xml, 'utf8');
  }

  async listReportJobs(tenantId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      return tx.reportExportJob.findMany({
        where: { tenantId },
        orderBy: { createdAt: 'desc' },
        take: 25,
      });
    });
  }

  private async gatherReportRows(tenantId: string, reportType: GenerateReportDto['reportType']) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      if (reportType === 'STAFF_PAYROLL_LEAVE') {
        const staff = await tx.staffProfile.findMany({
          where: { tenantId },
          orderBy: { fullName: 'asc' },
          take: 100,
        });
        return {
          headers: ['Staff Code', 'Name', 'Designation', 'Bank Account', 'Base Salary', 'Status'],
          rows: staff.map((s) => [
            s.staffCode,
            s.fullName,
            s.designation,
            `${s.bankName} ${maskBankAccount(s.bankAccountLast4)}`,
            formatPaisaAsPkr(s.baseSalaryPaisa),
            s.status,
          ]),
        };
      }

      if (reportType === 'FEE_COLLECTION_DEFAULTERS') {
        const invoices = await tx.feeInvoice.findMany({
          where: { tenantId },
          include: { student: { select: { rollNo: true, fullName: true } } },
          orderBy: { dueDate: 'asc' },
          take: 100,
        });
        return {
          headers: ['Invoice No', 'Student', 'Total', 'Paid', 'Status'],
          rows: invoices.map((i) => [
            i.invoiceNo,
            `${i.student.fullName} (${i.student.rollNo ?? ''})`,
            formatPaisaAsPkr(Number(i.totalPaisa)),
            formatPaisaAsPkr(Number(i.paidPaisa)),
            i.status,
          ]),
        };
      }

      if (reportType === 'AUDIT_LOGS') {
        const logs = await tx.auditLog.findMany({
          where: { tenantId },
          orderBy: { createdAt: 'desc' },
          take: 100,
        });
        return {
          headers: ['Timestamp', 'Actor Role', 'Action', 'Entity Type', 'Entity ID'],
          rows: logs.map((l) => [
            l.createdAt.toISOString(),
            l.actorRole ?? 'SYSTEM',
            l.action,
            l.entityType,
            l.entityId ?? '-',
          ]),
        };
      }

      const students = await tx.student.findMany({
        where: { tenantId, admissionStatus: 'ADMITTED' },
        orderBy: { rollNo: 'asc' },
        take: 100,
      });
      return {
        headers: ['Roll No', 'Student Name', 'Status', 'Admission Date'],
        rows: students.map((s) => [
          s.rollNo ?? s.admissionNo,
          s.fullName,
          s.admissionStatus,
          s.admissionDate.toISOString().slice(0, 10),
        ]),
      };
    });
  }

  async generateReport(
    tenant: ResolvedTenantContext,
    caller: AuthenticatedUserContext,
    dto: GenerateReportDto,
  ) {
    const requiredModule = PLAN_GATED_REPORTS[dto.reportType];
    if (requiredModule && !tenant.enabledModules.includes(requiredModule)) {
      throw new ForbiddenException({
        code: 'MODULE_NOT_IN_PLAN',
        message: `Module ${requiredModule} is not enabled for your current subscription plan.`,
        details: { module: requiredModule, reportType: dto.reportType },
      });
    }

    const { rows } = await this.gatherReportRows(tenant.id, dto.reportType);
    const ext = dto.format === 'PDF' ? 'pdf' : 'xlsx';
    const fileName = `${dto.reportType.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.${ext}`;
    const fileKey = `tenants/${tenant.id}/reports/${Date.now()}-${fileName}`;

    const job = await this.prisma.withTenant(tenant.id, async (tx) => {
      return tx.reportExportJob.create({
        data: {
          tenantId: tenant.id,
          requestedByUserId: caller.userId,
          requestedByRole: caller.roles[0] ?? 'STAFF',
          reportType: dto.reportType,
          format: dto.format,
          filtersJson: {
            termId: dto.termId ?? null,
            sectionId: dto.sectionId ?? null,
            fromDate: dto.fromDate ?? null,
            toDate: dto.toDate ?? null,
          },
          status: 'READY',
          fileKey,
          fileName,
          rowCount: rows.length,
          completedAt: new Date(),
        },
      });
    });

    await this.audit.record({
      tenantId: tenant.id,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'REPORT_EXPORTED',
      entityType: 'ReportExportJob',
      entityId: job.id,
      afterJson: {
        reportType: dto.reportType,
        format: dto.format,
        rowCount: rows.length,
        exportedAt: new Date().toISOString(),
      },
    });

    return job;
  }

  async downloadReport(
    tenantId: string,
    caller: AuthenticatedUserContext,
    jobId: string,
  ): Promise<{ buffer: Buffer; contentType: string; fileName: string }> {
    const job = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.reportExportJob.findFirst({ where: { id: jobId, tenantId } });
    });
    if (!job) {
      throw new NotFoundException({ code: 'REPORT_NOT_FOUND', message: 'Report job not found.' });
    }

    const { headers, rows } = await this.gatherReportRows(
      tenantId,
      job.reportType as GenerateReportDto['reportType'],
    );

    const buffer =
      job.format === 'PDF'
        ? buildSimplePdf([
            `INSTITUTION REPORT: ${job.reportType}`,
            `Generated: ${job.createdAt.toISOString()} | Rows: ${rows.length}`,
            '------------------------------------------------------------------------',
            headers.join(' | '),
            '------------------------------------------------------------------------',
            ...rows.map((r) => r.join(' | ')),
          ])
        : this.buildSpreadsheetXml(job.reportType, headers, rows);

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'REPORT_DOWNLOADED',
      entityType: 'ReportExportJob',
      entityId: job.id,
      afterJson: {
        reportType: job.reportType,
        format: job.format,
        fileName: job.fileName,
        downloadedAt: new Date().toISOString(),
      },
    });

    return {
      buffer,
      contentType:
        job.format === 'PDF'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      fileName: job.fileName,
    };
  }

  async listBackups(tenantId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      return tx.tenantBackupArchive.findMany({
        where: { tenantId },
        orderBy: { createdAt: 'desc' },
        take: 20,
      });
    });
  }

  private async buildEncryptedTenantSnapshot(tenantId: string, scope: string) {
    const snapshotData = await this.prisma.withTenant(tenantId, async (tx) => {
      const [students, staff, invoices] = await Promise.all([
        tx.student.findMany({ where: { tenantId }, take: 500 }),
        tx.staffProfile.findMany({
          where: { tenantId },
          select: {
            id: true,
            staffCode: true,
            fullName: true,
            designation: true,
            bankName: true,
            bankAccountLast4: true,
            status: true,
          },
        }),
        tx.feeInvoice.findMany({ where: { tenantId }, take: 500 }),
      ]);

      return {
        tenantId,
        scope,
        exportedAt: new Date().toISOString(),
        studentsCount: students.length,
        staff: staff.map((s) => ({
          ...s,
          bankAccountMasked: maskBankAccount(s.bankAccountLast4),
        })),
        invoicesCount: invoices.length,
      };
    });

    const plainBuffer = Buffer.from(JSON.stringify(snapshotData, null, 2), 'utf8');
    return encryptBackupBuffer(plainBuffer);
  }

  async createBackupExport(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: CreateBackupExportDto,
  ) {
    const { encryptedBuffer, checksumSha256 } = await this.buildEncryptedTenantSnapshot(
      tenantId,
      dto.scope,
    );
    const fileKey = `tenants/${tenantId}/backups/backup-${Date.now()}.json.enc`;
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const archive = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.tenantBackupArchive.create({
        data: {
          tenantId,
          createdByUserId: caller.userId,
          scope: dto.scope,
          encryptionAlg: 'AES-256-GCM',
          fileKey,
          sizeBytes: encryptedBuffer.length,
          checksumSha256,
          status: 'COMPLETED',
          expiresAt,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'BACKUP_CREATED',
      entityType: 'TenantBackupArchive',
      entityId: archive.id,
      afterJson: {
        scope: dto.scope,
        encryptionAlg: 'AES-256-GCM',
        sizeBytes: archive.sizeBytes,
        checksumSha256,
        reason: dto.reason,
        createdAt: new Date().toISOString(),
      },
    });

    return archive;
  }

  async downloadBackup(
    tenantId: string,
    caller: AuthenticatedUserContext,
    backupId: string,
  ): Promise<{ buffer: Buffer; fileName: string }> {
    const archive = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.tenantBackupArchive.findFirst({ where: { id: backupId, tenantId } });
    });
    if (!archive) {
      throw new NotFoundException({ code: 'BACKUP_NOT_FOUND', message: 'Backup archive not found.' });
    }

    const { encryptedBuffer } = await this.buildEncryptedTenantSnapshot(tenantId, archive.scope);

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'BACKUP_DOWNLOADED',
      entityType: 'TenantBackupArchive',
      entityId: archive.id,
      afterJson: {
        scope: archive.scope,
        encryptionAlg: archive.encryptionAlg,
        downloadedAt: new Date().toISOString(),
      },
    });

    return {
      buffer: encryptedBuffer,
      fileName: `tenant-backup-${archive.id.slice(0, 8)}.json.enc`,
    };
  }

  async getUsageSyncStatus(tenant: ResolvedTenantContext) {
    return this.prisma.withTenant(tenant.id, async (tx) => {
      const [entitlementRow, activeStudents, activeTeachers, latestLog] = await Promise.all([
        tx.tenantEntitlement.findUnique({
          where: { tenantId: tenant.id },
          select: { maxStudents: true, maxTeachers: true, maxStorageBytes: true },
        }),
        tx.student.count({ where: { tenantId: tenant.id, admissionStatus: 'ADMITTED' } }),
        tx.staffProfile.count({ where: { tenantId: tenant.id, status: 'ACTIVE' } }),
        tx.websiteUsageSyncLog.findFirst({
          where: { tenantId: tenant.id },
          orderBy: { syncedAt: 'desc' },
        }),
      ]);

      return {
        tenantId: tenant.id,
        planCode: tenant.planCode,
        activeStudents,
        maxStudents: entitlementRow?.maxStudents ?? 500,
        activeTeachers,
        maxTeachers: entitlementRow?.maxTeachers ?? 40,
        storageBytes: Number(latestLog?.storageBytes ?? 0),
        maxStorageBytes: Number(entitlementRow?.maxStorageBytes ?? 5_000_000_000),
        latestSync: latestLog
          ? {
              ...latestLog,
              storageBytes: Number(latestLog.storageBytes),
            }
          : null,
      };
    });
  }

  async syncUsageToWebsite(tenant: ResolvedTenantContext, caller: AuthenticatedUserContext) {
    const syncDate = new Date().toISOString().slice(0, 10);
    const [
      tenantRow,
      activeStudents,
      activeTeachers,
      libraryLoansCount,
      transportAssignmentsCount,
      hostelAllocationsCount,
    ] = await Promise.all([
      this.prisma.tenant.findUnique({
        where: { id: tenant.id },
        select: { subscriptionId: true },
      }),
      this.prisma.withTenant(tenant.id, (tx) =>
        tx.student.count({ where: { tenantId: tenant.id, admissionStatus: 'ADMITTED' } }),
      ),
      this.prisma.withTenant(tenant.id, (tx) =>
        tx.staffProfile.count({ where: { tenantId: tenant.id, status: 'ACTIVE' } }),
      ),
      this.prisma.withTenant(tenant.id, (tx) =>
        tx.libraryLoan.count({ where: { tenantId: tenant.id } }),
      ),
      this.prisma.withTenant(tenant.id, (tx) =>
        tx.transportAssignment.count({ where: { tenantId: tenant.id } }),
      ),
      this.prisma.withTenant(tenant.id, (tx) =>
        tx.hostelAllocation.count({ where: { tenantId: tenant.id } }),
      ),
    ]);

    const optionalModuleUsage = {
      LIBRARY: tenant.enabledModules.includes('LIBRARY') ? libraryLoansCount : 0,
      TRANSPORT: tenant.enabledModules.includes('TRANSPORT') ? transportAssignmentsCount : 0,
      HOSTEL: tenant.enabledModules.includes('HOSTEL') ? hostelAllocationsCount : 0,
    };

    const storageBytes = BigInt(4_200_000_000);
    const hmacSecret = process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';
    const rawBody = JSON.stringify({
      event: 'tenant.usage.reported',
      data: {
        tenantId: tenant.id,
        subscriptionId: tenantRow?.subscriptionId ?? tenant.id,
        studentsCount: activeStudents,
        teachersCount: activeTeachers,
        storageBytes: Number(storageBytes),
        enabledModules: tenant.enabledModules,
        optionalModuleUsage,
      },
    });
    const { signature } = signHmacPayload(hmacSecret, rawBody);

    const log = await this.prisma.withTenant(tenant.id, async (tx) => {
      return tx.websiteUsageSyncLog.upsert({
        where: { tenantId_syncDate: { tenantId: tenant.id, syncDate } },
        update: {
          activeStudents,
          activeTeachers,
          storageBytes,
          status: 'SYNCED',
          responseCode: 200,
          syncedAt: new Date(),
        },
        create: {
          tenantId: tenant.id,
          syncDate,
          activeStudents,
          activeTeachers,
          storageBytes,
          status: 'SYNCED',
          responseCode: 200,
        },
      });
    });

    await this.audit.record({
      tenantId: tenant.id,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'USAGE_SYNC_REPORTED',
      entityType: 'WebsiteUsageSyncLog',
      entityId: log.id,
      afterJson: {
        syncDate,
        activeStudents,
        activeTeachers,
        enabledModules: tenant.enabledModules,
        optionalModuleUsage,
        signaturePrefix: signature.slice(0, 12),
      },
    });

    return {
      ...log,
      storageBytes: Number(log.storageBytes),
      enabledModules: tenant.enabledModules,
      optionalModuleUsage,
    };
  }
}
