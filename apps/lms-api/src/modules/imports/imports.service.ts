import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AdmissionStatus, EnrollmentStatus, Gender, GuardianRelation } from '@prisma/client';
import type { BulkImportRequestDto, ImportEntity, ImportRowValidationResult } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class ImportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Returns a downloadable CSV template for the requested bulk import entity.
   */
  getTemplateCsv(entity: ImportEntity): { fileName: string; csv: string } {
    if (entity === 'STAFF') {
      return {
        fileName: 'staff-import-template.csv',
        csv: 'full_name,email,phone,role,department\nAyesha Siddiqui,ayesha@school.edu.pk,+923001112233,TEACHER,Science\n',
      };
    }
    if (entity === 'STRUCTURE') {
      return {
        fileName: 'academic-structure-template.csv',
        csv: 'campus_code,class_name,section_name,capacity,homeroom_teacher\nMAIN,Grade 9,A,35,Ayesha Siddiqui\n',
      };
    }
    return {
      fileName: 'students-import-template.csv',
      csv: 'admission_no,full_name,gender,dob,class_name,section_name,guardian_name,guardian_phone\nCGS-2026-0104,Amina Raza,FEMALE,2011-05-12,Grade 9,A,Tariq Raza,+923004128891\n',
    };
  }

  /**
   * Parses CSV rows and validates format, duplicate admission_no, phone rules,
   * and target class/section existence without mutating the database.
   */
  async dryRun(tenantId: string, dto: BulkImportRequestDto) {
    const lines = dto.csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      throw new BadRequestException({
        code: 'EMPTY_CSV',
        message: 'CSV file must contain a header row and at least one data row.',
      });
    }

    const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
    const idx = (col: string) => header.indexOf(col);

    const existingAdmissions = new Set<string>();
    const validClassSections = new Set<string>();

    await this.prisma.withTenant(tenantId, async (tx) => {
      const students = await tx.student.findMany({
        where: { tenantId },
        select: { admissionNo: true },
      });
      students.forEach((s) => existingAdmissions.add(s.admissionNo.toUpperCase()));

      const sections = await tx.section.findMany({
        where: { tenantId },
        include: { class: true },
      });
      sections.forEach((sec) =>
        validClassSections.add(`${sec.class.name.toLowerCase()}::${sec.name.toLowerCase()}`),
      );
    });

    const seenInFile = new Set<string>();
    const rows: ImportRowValidationResult[] = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.trim());
      const rowNumber = i + 1;
      const admissionNo = cols[idx('admission_no')] ?? '';
      const studentName = cols[idx('full_name')] ?? '';
      const className = cols[idx('class_name')] ?? '';
      const sectionName = cols[idx('section_name')] ?? '';
      const guardianPhone = cols[idx('guardian_phone')] ?? '';
      const classSection = `${className} - ${sectionName}`;

      let error: string | undefined;
      if (!admissionNo || !studentName) {
        error = `Row ${rowNumber}: Missing admission_no or full_name`;
      } else if (existingAdmissions.has(admissionNo.toUpperCase()) || seenInFile.has(admissionNo.toUpperCase())) {
        error = `Row ${rowNumber}: Duplicate admission_no ${admissionNo}`;
      } else if (!/^\+92\d{10}$/.test(guardianPhone.replace(/\s+/g, ''))) {
        error = `Row ${rowNumber}: Invalid phone format (expected +923001234567)`;
      } else if (!validClassSections.has(`${className.toLowerCase()}::${sectionName.toLowerCase()}`)) {
        error = `Row ${rowNumber}: Section '${sectionName}' not found in ${className}`;
      }

      seenInFile.add(admissionNo.toUpperCase());
      rows.push({
        rowNumber,
        admissionNo,
        studentName,
        classSection,
        guardianPhone,
        valid: !error,
        ...(error ? { error } : {}),
      });
    }

    const validCount = rows.filter((r) => r.valid).length;
    return {
      totalRows: rows.length,
      validCount,
      errorCount: rows.length - validCount,
      rows,
    };
  }

  /**
   * Commits all valid rows from a dry-run validated CSV inside a single tenant RLS transaction.
   */
  async commit(tenantId: string, actorUserId: string, dto: BulkImportRequestDto) {
    const preview = await this.dryRun(tenantId, dto);
    const lines = dto.csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
    const idx = (col: string) => header.indexOf(col);

    const validRows = preview.rows.filter((r) => r.valid);
    if (validRows.length === 0) {
      throw new BadRequestException({ code: 'NO_VALID_ROWS', message: 'No valid rows to commit.' });
    }

    const committedCount = await this.prisma.withTenant(tenantId, async (tx) => {
      const ent = await tx.tenantEntitlement.findUniqueOrThrow({ where: { tenantId } });
      if (ent.currentStudents + validRows.length > ent.maxStudents) {
        throw new ForbiddenException({
          code: 'PLAN_LIMIT_EXCEEDED',
          message: `Importing ${validRows.length} students would exceed plan limit (${ent.maxStudents}).`,
        });
      }

      const activeYear = await tx.academicYear.findFirstOrThrow({
        where: { tenantId, isActive: true },
      });
      const mainCampus = await tx.campus.findFirstOrThrow({ where: { tenantId } });
      const sections = await tx.section.findMany({ where: { tenantId }, include: { class: true } });
      const sectionLookup = new Map(
        sections.map((s) => [`${s.class.name.toLowerCase()}::${s.name.toLowerCase()}`, s]),
      );

      for (const row of validRows) {
        const cols = lines[row.rowNumber - 1].split(',').map((c) => c.trim());
        const dobStr = cols[idx('dob')] || '2011-01-01';
        const genderRaw = (cols[idx('gender')] || 'OTHER').toUpperCase();
        const gender = genderRaw === 'MALE' || genderRaw === 'FEMALE' ? (genderRaw as Gender) : Gender.OTHER;
        const guardianName = cols[idx('guardian_name')] || 'Guardian';
        const className = cols[idx('class_name')] ?? '';
        const sectionName = cols[idx('section_name')] ?? '';
        const section = sectionLookup.get(`${className.toLowerCase()}::${sectionName.toLowerCase()}`)!;

        const student = await tx.student.create({
          data: {
            tenantId,
            admissionNo: row.admissionNo,
            fullName: row.studentName,
            dob: new Date(dobStr),
            gender,
            admissionStatus: AdmissionStatus.ADMITTED,
            admissionDate: new Date(),
            qrCodeToken: `qr_${randomUUID()}`,
          },
        });

        const guardian = await tx.guardian.create({
          data: { tenantId, fullName: guardianName, phone: row.guardianPhone },
        });

        await tx.studentGuardian.create({
          data: {
            tenantId,
            studentId: student.id,
            guardianId: guardian.id,
            relation: GuardianRelation.GUARDIAN,
            isPrimaryContact: true,
          },
        });

        await tx.enrollment.create({
          data: {
            tenantId,
            studentId: student.id,
            academicYearId: activeYear.id,
            campusId: mainCampus.id,
            classId: section.classId,
            sectionId: section.id,
            status: EnrollmentStatus.ACTIVE,
          },
        });
      }

      await tx.tenantEntitlement.update({
        where: { tenantId },
        data: { currentStudents: { increment: validRows.length } },
      });

      return validRows.length;
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'BULK_IMPORT_COMMITTED',
      entityType: dto.entity,
      afterJson: { committedCount, skippedErrors: preview.errorCount },
    });

    return { committedCount, skippedErrors: preview.errorCount };
  }
}
