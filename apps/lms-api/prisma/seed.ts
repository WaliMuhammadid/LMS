import {
  AcademicMode,
  AdmissionStatus,
  DegreeType,
  EnrollmentStatus,
  Gender,
  GuardianRelation,
  PermissionAction,
  PermissionScope,
  PrismaClient,
  TenantStatus,
  UserStatus,
} from '@prisma/client';
import * as argon2 from 'argon2';
import { DEFAULT_GRADING_BANDS, SYSTEM_ROLES, type SystemRoleCode } from '@lms/shared';

const prisma = new PrismaClient();

const ROLE_LABELS: Record<SystemRoleCode, string> = {
  SUPER_ADMIN: 'Super Admin',
  INSTITUTION_ADMIN: 'Institution Admin',
  PRINCIPAL_DEAN: 'Principal / Dean',
  HOD: 'Head of Department',
  TEACHER: 'Teacher',
  STUDENT: 'Student',
  PARENT_GUARDIAN: 'Parent / Guardian',
  ACCOUNTANT: 'Accountant',
  LIBRARIAN: 'Librarian',
  STAFF: 'Staff',
};

const ADMIN_PERMS: Array<{ resource: string; action: PermissionAction; scope: PermissionScope }> = [
  { resource: 'tenant', action: 'READ', scope: 'ALL' },
  { resource: 'tenant', action: 'UPDATE', scope: 'ALL' },
  { resource: 'roles', action: 'READ', scope: 'ALL' },
  { resource: 'roles', action: 'UPDATE', scope: 'ALL' },
  { resource: 'audit_logs', action: 'READ', scope: 'ALL' },
  { resource: 'audit_logs', action: 'EXPORT', scope: 'ALL' },
  { resource: 'storage', action: 'CREATE', scope: 'ALL' },
  { resource: 'academics', action: 'READ', scope: 'ALL' },
  { resource: 'academics', action: 'CREATE', scope: 'ALL' },
  { resource: 'sis', action: 'READ', scope: 'ALL' },
  { resource: 'sis', action: 'CREATE', scope: 'ALL' },
  { resource: 'sis', action: 'UPDATE', scope: 'ALL' },
  { resource: 'sis', action: 'APPROVE', scope: 'ALL' },
  { resource: 'imports', action: 'READ', scope: 'ALL' },
  { resource: 'imports', action: 'CREATE', scope: 'ALL' },
  { resource: 'courses', action: 'READ', scope: 'ALL' },
  { resource: 'courses', action: 'CREATE', scope: 'ALL' },
  { resource: 'courses', action: 'UPDATE', scope: 'ALL' },
  { resource: 'assignments', action: 'READ', scope: 'ALL' },
  { resource: 'assignments', action: 'CREATE', scope: 'ALL' },
  { resource: 'assignments', action: 'UPDATE', scope: 'ALL' },
  { resource: 'quizzes', action: 'READ', scope: 'ALL' },
  { resource: 'quizzes', action: 'CREATE', scope: 'ALL' },
  { resource: 'quizzes', action: 'UPDATE', scope: 'ALL' },
  { resource: 'live_classes', action: 'READ', scope: 'ALL' },
  { resource: 'live_classes', action: 'CREATE', scope: 'ALL' },
  { resource: 'live_classes', action: 'UPDATE', scope: 'ALL' },
  { resource: 'gradebook', action: 'READ', scope: 'ALL' },
  { resource: 'gradebook', action: 'CREATE', scope: 'ALL' },
  { resource: 'gradebook', action: 'UPDATE', scope: 'ALL' },
  { resource: 'gradebook', action: 'APPROVE', scope: 'ALL' },
  { resource: 'gradebook', action: 'EXPORT', scope: 'ALL' },
  { resource: 'attendance', action: 'READ', scope: 'ALL' },
  { resource: 'attendance', action: 'CREATE', scope: 'ALL' },
  { resource: 'attendance', action: 'UPDATE', scope: 'ALL' },
  { resource: 'attendance', action: 'APPROVE', scope: 'ALL' },
  { resource: 'calendar', action: 'READ', scope: 'ALL' },
  { resource: 'calendar', action: 'CREATE', scope: 'ALL' },
  { resource: 'calendar', action: 'UPDATE', scope: 'ALL' },
  { resource: 'calendar', action: 'DELETE', scope: 'ALL' },
  { resource: 'fees', action: 'READ', scope: 'ALL' },
  { resource: 'fees', action: 'CREATE', scope: 'ALL' },
  { resource: 'fees', action: 'UPDATE', scope: 'ALL' },
  { resource: 'fees', action: 'APPROVE', scope: 'ALL' },
  { resource: 'communication', action: 'READ', scope: 'ALL' },
  { resource: 'communication', action: 'CREATE', scope: 'ALL' },
  { resource: 'communication', action: 'UPDATE', scope: 'ALL' },
  { resource: 'communication', action: 'EXPORT', scope: 'ALL' },
  { resource: 'staff', action: 'READ', scope: 'ALL' },
  { resource: 'staff', action: 'CREATE', scope: 'ALL' },
  { resource: 'staff', action: 'UPDATE', scope: 'ALL' },
  { resource: 'staff', action: 'APPROVE', scope: 'ALL' },
  { resource: 'payroll', action: 'READ', scope: 'ALL' },
  { resource: 'payroll', action: 'CREATE', scope: 'ALL' },
  { resource: 'payroll', action: 'UPDATE', scope: 'ALL' },
  { resource: 'payroll', action: 'APPROVE', scope: 'ALL' },
  { resource: 'payslips', action: 'READ', scope: 'ALL' },
  { resource: 'analytics', action: 'READ', scope: 'ALL' },
  { resource: 'analytics', action: 'CREATE', scope: 'ALL' },
  { resource: 'reports', action: 'READ', scope: 'ALL' },
  { resource: 'reports', action: 'EXPORT', scope: 'ALL' },
  { resource: 'backups', action: 'READ', scope: 'ALL' },
  { resource: 'backups', action: 'CREATE', scope: 'ALL' },
  { resource: 'backups', action: 'EXPORT', scope: 'ALL' },
  { resource: 'library', action: 'READ', scope: 'ALL' },
  { resource: 'library', action: 'CREATE', scope: 'ALL' },
  { resource: 'library', action: 'UPDATE', scope: 'ALL' },
  { resource: 'transport', action: 'READ', scope: 'ALL' },
  { resource: 'transport', action: 'CREATE', scope: 'ALL' },
  { resource: 'transport', action: 'DELETE', scope: 'ALL' },
  { resource: 'hostel', action: 'READ', scope: 'ALL' },
  { resource: 'hostel', action: 'CREATE', scope: 'ALL' },
  { resource: 'hostel', action: 'APPROVE', scope: 'ALL' },
];

const DEFAULT_PERMISSIONS: Record<SystemRoleCode, Array<{ resource: string; action: PermissionAction; scope: PermissionScope }>> = {
  SUPER_ADMIN: ADMIN_PERMS,
  INSTITUTION_ADMIN: ADMIN_PERMS,
  PRINCIPAL_DEAN: [
    { resource: 'tenant', action: 'READ', scope: 'ALL' },
    { resource: 'roles', action: 'READ', scope: 'ALL' },
    { resource: 'audit_logs', action: 'READ', scope: 'ALL' },
    { resource: 'academics', action: 'READ', scope: 'ALL' },
    { resource: 'sis', action: 'READ', scope: 'ALL' },
    { resource: 'sis', action: 'APPROVE', scope: 'ALL' },
    { resource: 'gradebook', action: 'READ', scope: 'ALL' },
    { resource: 'gradebook', action: 'APPROVE', scope: 'ALL' },
    { resource: 'gradebook', action: 'EXPORT', scope: 'ALL' },
    { resource: 'attendance', action: 'READ', scope: 'ALL' },
    { resource: 'attendance', action: 'APPROVE', scope: 'ALL' },
    { resource: 'calendar', action: 'READ', scope: 'ALL' },
    { resource: 'calendar', action: 'CREATE', scope: 'ALL' },
    { resource: 'staff', action: 'READ', scope: 'ALL' },
    { resource: 'staff', action: 'APPROVE', scope: 'ALL' },
    { resource: 'payslips', action: 'READ', scope: 'SELF' },
    { resource: 'analytics', action: 'READ', scope: 'ALL' },
    { resource: 'analytics', action: 'CREATE', scope: 'ALL' },
    { resource: 'reports', action: 'READ', scope: 'ALL' },
    { resource: 'reports', action: 'EXPORT', scope: 'ALL' },
  ],
  HOD: [
    { resource: 'academics', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'sis', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'gradebook', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'attendance', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'calendar', action: 'READ', scope: 'ALL' },
    { resource: 'staff', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'payslips', action: 'READ', scope: 'SELF' },
    { resource: 'analytics', action: 'READ', scope: 'DEPARTMENT' },
    { resource: 'reports', action: 'READ', scope: 'DEPARTMENT' },
  ],
  TEACHER: [
    { resource: 'academics', action: 'READ', scope: 'ASSIGNED' },
    { resource: 'sis', action: 'READ', scope: 'ASSIGNED' },
    { resource: 'storage', action: 'CREATE', scope: 'ASSIGNED' },
    { resource: 'gradebook', action: 'READ', scope: 'ASSIGNED' },
    { resource: 'gradebook', action: 'UPDATE', scope: 'ASSIGNED' },
    { resource: 'attendance', action: 'READ', scope: 'ASSIGNED' },
    { resource: 'attendance', action: 'CREATE', scope: 'ASSIGNED' },
    { resource: 'attendance', action: 'APPROVE', scope: 'ASSIGNED' },
    { resource: 'calendar', action: 'READ', scope: 'ALL' },
    { resource: 'calendar', action: 'CREATE', scope: 'ASSIGNED' },
    { resource: 'communication', action: 'READ', scope: 'ASSIGNED' },
    { resource: 'communication', action: 'CREATE', scope: 'ASSIGNED' },
    { resource: 'communication', action: 'UPDATE', scope: 'SELF' },
    { resource: 'staff', action: 'READ', scope: 'SELF' },
    { resource: 'staff', action: 'CREATE', scope: 'SELF' },
    { resource: 'payslips', action: 'READ', scope: 'SELF' },
    { resource: 'analytics', action: 'READ', scope: 'ASSIGNED' },
  ],
  STUDENT: [
    { resource: 'academics', action: 'READ', scope: 'SELF' },
    { resource: 'sis', action: 'READ', scope: 'SELF' },
    { resource: 'gradebook', action: 'READ', scope: 'SELF' },
    { resource: 'attendance', action: 'READ', scope: 'SELF' },
    { resource: 'calendar', action: 'READ', scope: 'ALL' },
    { resource: 'communication', action: 'READ', scope: 'SELF' },
    { resource: 'communication', action: 'CREATE', scope: 'SELF' },
    { resource: 'communication', action: 'UPDATE', scope: 'SELF' },
    { resource: 'library', action: 'READ', scope: 'SELF' },
    { resource: 'transport', action: 'READ', scope: 'SELF' },
    { resource: 'hostel', action: 'READ', scope: 'SELF' },
    { resource: 'hostel', action: 'CREATE', scope: 'SELF' },
  ],
  PARENT_GUARDIAN: [
    { resource: 'sis', action: 'READ', scope: 'SELF' },
    { resource: 'gradebook', action: 'READ', scope: 'SELF' },
    { resource: 'attendance', action: 'READ', scope: 'SELF' },
    { resource: 'attendance', action: 'CREATE', scope: 'SELF' },
    { resource: 'calendar', action: 'READ', scope: 'ALL' },
    { resource: 'fees', action: 'READ', scope: 'SELF' },
    { resource: 'fees', action: 'CREATE', scope: 'SELF' },
    { resource: 'communication', action: 'READ', scope: 'SELF' },
    { resource: 'communication', action: 'CREATE', scope: 'SELF' },
    { resource: 'communication', action: 'UPDATE', scope: 'SELF' },
    { resource: 'library', action: 'READ', scope: 'SELF' },
    { resource: 'transport', action: 'READ', scope: 'SELF' },
    { resource: 'hostel', action: 'READ', scope: 'SELF' },
    { resource: 'hostel', action: 'CREATE', scope: 'SELF' },
  ],
  ACCOUNTANT: [
    { resource: 'sis', action: 'READ', scope: 'ALL' },
    { resource: 'fees', action: 'READ', scope: 'ALL' },
    { resource: 'fees', action: 'CREATE', scope: 'ALL' },
    { resource: 'fees', action: 'UPDATE', scope: 'ALL' },
    { resource: 'fees', action: 'APPROVE', scope: 'ALL' },
    { resource: 'staff', action: 'READ', scope: 'ALL' },
    { resource: 'payroll', action: 'READ', scope: 'ALL' },
    { resource: 'payroll', action: 'CREATE', scope: 'ALL' },
    { resource: 'payroll', action: 'UPDATE', scope: 'ALL' },
    { resource: 'payroll', action: 'APPROVE', scope: 'ALL' },
    { resource: 'payslips', action: 'READ', scope: 'ALL' },
    { resource: 'reports', action: 'READ', scope: 'ALL' },
    { resource: 'reports', action: 'EXPORT', scope: 'ALL' },
  ],
  LIBRARIAN: [
    { resource: 'sis', action: 'READ', scope: 'ALL' },
    { resource: 'staff', action: 'READ', scope: 'SELF' },
    { resource: 'staff', action: 'CREATE', scope: 'SELF' },
    { resource: 'payslips', action: 'READ', scope: 'SELF' },
    { resource: 'library', action: 'READ', scope: 'ALL' },
    { resource: 'library', action: 'CREATE', scope: 'ALL' },
    { resource: 'library', action: 'UPDATE', scope: 'ALL' },
  ],
  STAFF: [
    { resource: 'tenant', action: 'READ', scope: 'SELF' },
    { resource: 'staff', action: 'READ', scope: 'SELF' },
    { resource: 'staff', action: 'CREATE', scope: 'SELF' },
    { resource: 'payslips', action: 'READ', scope: 'SELF' },
    { resource: 'transport', action: 'READ', scope: 'ALL' },
    { resource: 'hostel', action: 'READ', scope: 'ALL' },
    { resource: 'hostel', action: 'APPROVE', scope: 'ALL' },
  ],
};

async function seedTenant(params: {
  subscriptionId: string;
  slug: string;
  name: string;
  academicMode: AcademicMode;
  planCode: string;
  maxStudents: number;
  maxTeachers: number;
  maxStorageBytes: bigint;
  enabledModules: string[];
  adminEmail: string;
  adminName: string;
  adminPhone: string;
  campusName: string;
  campusCode: string;
  deptName: string;
  deptCode: string;
  programName: string;
  degreeType: DegreeType;
  className: string;
  sectionName: string;
  subjectCode: string;
  subjectName: string;
  studentAdmNo: string;
  studentName: string;
  studentNameUr: string;
  guardianName: string;
  guardianPhone: string;
}) {
  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT set_config('app.bypass_rls', 'true', true)`;

    const tenant = await tx.tenant.upsert({
      where: { slug: params.slug },
      update: {},
      create: {
        subscriptionId: params.subscriptionId,
        slug: params.slug,
        name: params.name,
        academicMode: params.academicMode,
        status: TenantStatus.ACTIVE,
        brandingJson: { primaryColor: '#1D4ED8', address: 'Lahore, Pakistan', contactEmail: params.adminEmail },
        settingsJson: { academicYear: '2026-2027', require2faForAdmins: false },
      },
    });

    await tx.tenantEntitlement.upsert({
      where: { tenantId: tenant.id },
      update: {},
      create: {
        tenantId: tenant.id,
        planCode: params.planCode,
        maxStudents: params.maxStudents,
        maxTeachers: params.maxTeachers,
        maxStorageBytes: params.maxStorageBytes,
        enabledModules: params.enabledModules,
        currentStudents: 1,
        currentTeachers: 12,
        currentStorageBytes: BigInt(2) * BigInt(1024 * 1024 * 1024),
      },
    });

    const roleMap = new Map<string, string>();
    for (const code of SYSTEM_ROLES) {
      const role = await tx.role.upsert({
        where: { tenantId_code: { tenantId: tenant.id, code } },
        update: {},
        create: { tenantId: tenant.id, code, name: ROLE_LABELS[code], isSystem: true },
      });
      roleMap.set(code, role.id);
      for (const perm of DEFAULT_PERMISSIONS[code]) {
        await tx.rolePermission.upsert({
          where: {
            tenantId_roleId_resource_action: {
              tenantId: tenant.id,
              roleId: role.id,
              resource: perm.resource,
              action: perm.action,
            },
          },
          update: {},
          create: { tenantId: tenant.id, roleId: role.id, resource: perm.resource, action: perm.action, scope: perm.scope },
        });
      }
    }

    const passwordHash = await argon2.hash('AdminPass123!');
    const adminUser = await tx.user.upsert({
      where: { tenantId_email: { tenantId: tenant.id, email: params.adminEmail } },
      update: {},
      create: {
        tenantId: tenant.id,
        email: params.adminEmail,
        phone: params.adminPhone,
        passwordHash,
        fullName: params.adminName,
        status: UserStatus.ACTIVE,
      },
    });

    await tx.userRole.upsert({
      where: { tenantId_userId_roleId: { tenantId: tenant.id, userId: adminUser.id, roleId: roleMap.get('INSTITUTION_ADMIN')! } },
      update: {},
      create: { tenantId: tenant.id, userId: adminUser.id, roleId: roleMap.get('INSTITUTION_ADMIN')! },
    });

    const campus = await tx.campus.upsert({
      where: { tenantId_code: { tenantId: tenant.id, code: params.campusCode } },
      update: {},
      create: { tenantId: tenant.id, name: params.campusName, code: params.campusCode, isMain: true },
    });

    const dept = await tx.department.upsert({
      where: { tenantId_code: { tenantId: tenant.id, code: params.deptCode } },
      update: {},
      create: { tenantId: tenant.id, campusId: campus.id, name: params.deptName, code: params.deptCode },
    });

    const year = await tx.academicYear.upsert({
      where: { tenantId_name: { tenantId: tenant.id, name: '2026-2027' } },
      update: {},
      create: {
        tenantId: tenant.id,
        name: '2026-2027',
        startDate: new Date('2026-08-01'),
        endDate: new Date('2027-06-30'),
        isActive: true,
      },
    });

    const existingClass = await tx.class.findFirst({ where: { tenantId: tenant.id, name: params.className } });
    const cls = existingClass ?? (await tx.class.create({ data: { tenantId: tenant.id, name: params.className, levelOrder: 1 } }));

    if (!existingClass) {
      await tx.program.create({
        data: { tenantId: tenant.id, departmentId: dept.id, name: params.programName, degreeType: params.degreeType, totalSemesters: params.degreeType === DegreeType.BS ? 8 : 2 },
      });
    }

    const section = await tx.section.upsert({
      where: { tenantId_classId_name: { tenantId: tenant.id, classId: cls.id, name: params.sectionName } },
      update: {},
      create: { tenantId: tenant.id, classId: cls.id, name: params.sectionName, capacity: 35, homeroomTeacherName: 'Ayesha Siddiqui' },
    });

    const subject = await tx.subject.upsert({
      where: { tenantId_code: { tenantId: tenant.id, code: params.subjectCode } },
      update: {},
      create: { tenantId: tenant.id, departmentId: dept.id, code: params.subjectCode, name: params.subjectName, creditHours: 3.0 },
    });

    const termExists = await tx.term.findFirst({ where: { tenantId: tenant.id, academicYearId: year.id } });
    const term = termExists ?? (await tx.term.create({ data: { tenantId: tenant.id, academicYearId: year.id, name: 'Term 1', startDate: new Date('2026-08-01'), endDate: new Date('2026-12-31'), isActive: true } }));

    const offering = await tx.courseOffering.upsert({
      where: { tenantId_termId_sectionId_subjectId: { tenantId: tenant.id, termId: term.id, sectionId: section.id, subjectId: subject.id } },
      update: {},
      create: { tenantId: tenant.id, termId: term.id, sectionId: section.id, subjectId: subject.id, teacherName: 'Prof. Sajid Ali' },
    });

    const slotCount = await tx.timetableSlot.count({ where: { tenantId: tenant.id } });
    if (slotCount === 0) {
      await tx.timetableSlot.create({
        data: { tenantId: tenant.id, courseOfferingId: offering.id, dayOfWeek: 1, startTime: '08:00', endTime: '08:45', roomName: 'Room 204' },
      });
    }

    // Milestone 3 seed: Module, Lesson, Assignment, Question Bank, Quiz & Live Session
    const moduleCount = await tx.courseModule.count({ where: { tenantId: tenant.id, courseOfferingId: offering.id } });
    if (moduleCount === 0) {
      const mod = await tx.courseModule.create({
        data: { tenantId: tenant.id, courseOfferingId: offering.id, title: 'Module 1: Core Foundations', sortOrder: 1, isPublished: true },
      });
      await tx.lesson.create({
        data: { tenantId: tenant.id, moduleId: mod.id, title: '1.1 Concept Lecture', contentType: 'VIDEO', durationSec: 1080, sortOrder: 1, isPublished: true },
      });
      await tx.assignment.create({
        data: {
          tenantId: tenant.id,
          courseOfferingId: offering.id,
          title: 'Lab Report 2',
          instructionsHtml: '<p>Submit your complete experimental findings and calculations.</p>',
          maxScore: 50,
          dueAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          isPublished: true,
        },
      });
      const q1 = await tx.questionBankItem.create({
        data: {
          tenantId: tenant.id,
          subjectId: subject.id,
          createdBy: adminUser.id,
          questionType: 'MCQ_SINGLE',
          promptHtml: 'Find the roots of 2x^2 - 7x + 3 = 0.',
          optionsJson: [{ id: 'A', text: 'x = 1/2, x = -3' }, { id: 'B', text: 'x = 1/2, x = 3' }],
          correctAnswerJson: 'B',
          defaultMarks: 2,
        },
      });
      const quiz = await tx.quiz.create({
        data: {
          tenantId: tenant.id,
          courseOfferingId: offering.id,
          title: 'Midterm Quiz 2',
          durationMinutes: 30,
          startsAt: new Date(),
          endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          totalMarks: 2,
        },
      });
      await tx.quizQuestion.create({
        data: { tenantId: tenant.id, quizId: quiz.id, questionId: q1.id, marks: 2, sortOrder: 1 },
      });
      await tx.liveSession.create({
        data: {
          tenantId: tenant.id,
          courseOfferingId: offering.id,
          title: 'Live Problem Solving Session',
          provider: 'JITSI',
          joinUrl: `https://meet.jit.si/${params.slug}-${offering.id.slice(0, 8)}`,
          startsAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
          durationMin: 45,
        },
      });
    }

    const studentExists = await tx.student.findUnique({ where: { tenantId_admissionNo: { tenantId: tenant.id, admissionNo: params.studentAdmNo } } });
    if (!studentExists) {
      const student = await tx.student.create({
        data: {
          tenantId: tenant.id,
          admissionNo: params.studentAdmNo,
          rollNo: '001',
          fullName: params.studentName,
          fullNameUr: params.studentNameUr,
          dob: new Date('2010-08-14'),
          gender: Gender.MALE,
          admissionStatus: AdmissionStatus.ADMITTED,
          admissionDate: new Date('2026-08-01'),
          qrCodeToken: `qr_${params.slug}_001`,
        },
      });
      const guardian = await tx.guardian.create({ data: { tenantId: tenant.id, fullName: params.guardianName, phone: params.guardianPhone } });
      await tx.studentGuardian.create({ data: { tenantId: tenant.id, studentId: student.id, guardianId: guardian.id, relation: GuardianRelation.MOTHER, isPrimaryContact: true } });
      await tx.enrollment.create({
        data: { tenantId: tenant.id, studentId: student.id, academicYearId: year.id, campusId: campus.id, classId: cls.id, sectionId: section.id, status: EnrollmentStatus.ACTIVE },
      });

      // Milestone 4 seed: Grading scale, Gradebook entries, Report Card, Attendance & Calendar events
      await tx.gradingScale.upsert({
        where: { tenantId_name: { tenantId: tenant.id, name: 'Standard 4.0 GPA & Percentage' } },
        update: {},
        create: {
          tenantId: tenant.id,
          name: 'Standard 4.0 GPA & Percentage',
          scaleType: 'GPA_4',
          isDefault: true,
          bandsJson: DEFAULT_GRADING_BANDS,
        },
      });

      await tx.gradebookEntry.createMany({
        data: [
          {
            tenantId: tenant.id,
            courseOfferingId: offering.id,
            studentId: student.id,
            assessmentKey: 'quiz_1',
            assessmentTitle: 'Quiz 1',
            weightPercent: 15,
            maxScore: 100,
            score: 88,
            gradedBy: adminUser.id,
          },
          {
            tenantId: tenant.id,
            courseOfferingId: offering.id,
            studentId: student.id,
            assessmentKey: 'lab_2',
            assessmentTitle: 'Lab Report 2',
            weightPercent: 20,
            maxScore: 100,
            score: 92,
            gradedBy: adminUser.id,
          },
          {
            tenantId: tenant.id,
            courseOfferingId: offering.id,
            studentId: student.id,
            assessmentKey: 'midterm',
            assessmentTitle: 'Midterm Exam',
            weightPercent: 30,
            maxScore: 100,
            score: 85,
            gradedBy: adminUser.id,
          },
          {
            tenantId: tenant.id,
            courseOfferingId: offering.id,
            studentId: student.id,
            assessmentKey: 'final',
            assessmentTitle: 'Final Exam',
            weightPercent: 35,
            maxScore: 100,
            score: 90,
            gradedBy: adminUser.id,
          },
        ],
      });

      await tx.termResult.create({
        data: {
          tenantId: tenant.id,
          termId: term.id,
          courseOfferingId: offering.id,
          studentId: student.id,
          weightedPercentage: 88.6,
          letterGrade: 'A',
          gradePoint: 3.8,
          statusLabel: 'DISTINCTION',
          remark: 'Strong analytical mastery',
          isReleased: true,
          releasedAt: new Date(),
        },
      });

      await tx.reportCard.create({
        data: {
          tenantId: tenant.id,
          termId: term.id,
          studentId: student.id,
          overallPercentage: 88.6,
          termGpa: 3.8,
          cumulativeGpa: 3.8,
          classRank: 1,
          classTotal: 1,
          attendancePct: 94.0,
          promotionStatus: 'PROMOTED',
          isPublished: true,
        },
      });

      const attSession = await tx.attendanceSession.create({
        data: {
          tenantId: tenant.id,
          sessionDate: new Date('2026-10-14T00:00:00.000Z'),
          sectionId: section.id,
          takenBy: adminUser.id,
        },
      });
      await tx.attendanceRecord.create({
        data: {
          tenantId: tenant.id,
          sessionId: attSession.id,
          studentId: student.id,
          status: 'PRESENT',
          note: 'On time',
        },
      });

      await tx.leaveRequest.create({
        data: {
          tenantId: tenant.id,
          studentId: student.id,
          requestedBy: adminUser.id,
          fromDate: new Date('2026-10-16T00:00:00.000Z'),
          toDate: new Date('2026-10-16T00:00:00.000Z'),
          reason: 'Family medical appointment',
          status: 'PENDING',
        },
      });

      await tx.calendarEvent.createMany({
        data: [
          {
            tenantId: tenant.id,
            title: 'Midterm Quiz 2',
            titleUr: 'مڈٹرم کوئز 2',
            category: 'EXAM',
            startsAt: new Date('2026-10-14T09:00:00.000Z'),
            endsAt: new Date('2026-10-14T10:30:00.000Z'),
            location: 'Main Examination Hall / Room 204',
            sectionId: section.id,
            courseOfferingId: offering.id,
            createdBy: adminUser.id,
          },
          {
            tenantId: tenant.id,
            title: 'Parent-Teacher Meeting',
            titleUr: 'والدین اساتذہ ملاقات',
            category: 'PTM',
            startsAt: new Date('2026-10-18T10:00:00.000Z'),
            endsAt: new Date('2026-10-18T14:00:00.000Z'),
            location: 'Main Auditorium',
            createdBy: adminUser.id,
          },
          {
            tenantId: tenant.id,
            title: 'Iqbal Day Holiday',
            titleUr: 'یوم اقبال کی تعطیل',
            category: 'HOLIDAY',
            startsAt: new Date('2026-10-29T00:00:00.000Z'),
            isAllDay: true,
            location: 'Campus Closed',
            createdBy: adminUser.id,
          },
        ],
      });

      // Milestone 5A seed: Fee Structure, Invoice (in paisa), Line Items & Pending Bank Challan
      const feeStruct = await tx.feeStructure.create({
        data: {
          tenantId: tenant.id,
          name: 'Term 1 Standard Tuition & Labs',
          termId: term.id,
          classId: cls.id,
          dueDaysAfterIssue: 15,
          lateFeePaisa: BigInt(50000), // PKR 500
          itemsJson: [
            { title: 'Tuition Fee', amountPaisa: 1500000 },
            { title: 'Computer Lab Fee', amountPaisa: 200000 },
            { title: 'Library & Exam Fee', amountPaisa: 150000 },
          ],
          totalPaisa: BigInt(1850000), // PKR 18,500
        },
      });

      const inv = await tx.feeInvoice.create({
        data: {
          tenantId: tenant.id,
          invoiceNo: `INV-2026-${params.studentAdmNo.slice(-4)}`,
          studentId: student.id,
          feeStructureId: feeStruct.id,
          termId: term.id,
          billingMonth: 'October 2026',
          dueDate: new Date('2026-11-10T00:00:00.000Z'),
          subtotalPaisa: BigInt(1850000),
          totalPaisa: BigInt(1850000),
          status: 'PENDING_VERIFICATION',
        },
      });

      await tx.feeInvoiceItem.createMany({
        data: [
          { tenantId: tenant.id, invoiceId: inv.id, title: 'Tuition Fee', amountPaisa: BigInt(1500000) },
          { tenantId: tenant.id, invoiceId: inv.id, title: 'Computer Lab Fee', amountPaisa: BigInt(200000) },
          { tenantId: tenant.id, invoiceId: inv.id, title: 'Library & Exam Fee', amountPaisa: BigInt(150000) },
        ],
      });

      await tx.bankChallanSubmission.create({
        data: {
          tenantId: tenant.id,
          invoiceId: inv.id,
          studentId: student.id,
          bankName: 'HBL Gulberg Branch',
          referenceNo: `HBL-${params.studentAdmNo.slice(-4)}99`,
          paidDate: new Date('2026-10-14T00:00:00.000Z'),
          amountPaisa: BigInt(1850000),
          slipStorageKey: `tenants/${tenant.id}/challans/demo-slip.jpg`,
          status: 'PENDING',
        },
      });

      // Milestone 5B seed: Announcements, Bilingual Templates, Quota & Course Forum
      await tx.announcement.create({
        data: {
          tenantId: tenant.id,
          authorUserId: adminUser.id,
          authorName: params.adminName,
          authorRole: 'INSTITUTION_ADMIN',
          title: 'Winter Timing Update: School hours shift to 8:15 AM',
          titleUr: 'موسم سرما کے اوقات: تعلیمی اوقات صبح 8:15 بجے سے شروع ہوں گے',
          body: 'Morning assembly begins at 8:15 AM from Nov 1. Transport routes adjusted accordingly.',
          bodyUr: 'یکم نومبر سے صبح کی اسمبلی 8:15 بجے ہوگی۔ ٹرانسپورٹ روٹس اس کے مطابق ایڈجسٹ کیے گئے ہیں۔',
          audienceScope: 'ALL',
          isPinned: true,
          isUrgent: true,
          channelsJson: ['IN_APP', 'EMAIL', 'WHATSAPP'],
        },
      });

      await tx.notificationTemplate.createMany({
        data: [
          {
            tenantId: tenant.id,
            code: 'ABSENCE_ALERT',
            category: 'ABSENCE_ALERT',
            titleEn: 'Attendance Alert: {{studentName}} Marked Absent',
            titleUr: 'حاضری الرٹ: {{studentName}} غیر حاضر',
            bodyEn: '{{studentName}} was marked absent on {{date}}.',
            bodyUr: '{{studentName}} کو {{date}} کو غیر حاضر نشان زد کیا گیا۔',
          },
          {
            tenantId: tenant.id,
            code: 'FEE_INVOICE_ISSUED',
            category: 'FEE_BILLING',
            titleEn: 'New Fee Invoice {{invoiceNo}}',
            titleUr: 'نئی فیس انوائس {{invoiceNo}}',
            bodyEn: 'Fee invoice for {{amount}} is due on {{dueDate}}.',
            bodyUr: '{{amount}} کی فیس انوائس کی آخری تاریخ {{dueDate}} ہے۔',
          },
        ],
      });

      await tx.tenantMessageQuota.upsert({
        where: { tenantId_monthKey: { tenantId: tenant.id, monthKey: '2026-12' } },
        update: {},
        create: { tenantId: tenant.id, monthKey: '2026-12', monthlyLimit: 5000, usedCount: 1420 },
      });
    }

    return tenant;
  });
}

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to run lms-api seed in production (NODE_ENV=production).');
  }

  await seedTenant({
    subscriptionId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    slug: 'crescent-grammar',
    name: 'Crescent Grammar School',
    academicMode: AcademicMode.K12_SCHOOL,
    planCode: 'GROWTH',
    maxStudents: 1200,
    maxTeachers: 100,
    maxStorageBytes: BigInt(100) * BigInt(1024 * 1024 * 1024),
    enabledModules: ['LIBRARY', 'TRANSPORT'],
    adminEmail: 'tariq@crescent.edu.pk',
    adminName: 'Tariq Mahmood',
    adminPhone: '+923001234567',
    campusName: 'Main Campus - Gulberg',
    campusCode: 'MAIN',
    deptName: 'Secondary Sciences',
    deptCode: 'SCI',
    programName: 'Matriculation Science',
    degreeType: DegreeType.K12,
    className: 'Grade 10',
    sectionName: 'A',
    subjectCode: 'MATH-101',
    subjectName: 'Mathematics',
    studentAdmNo: 'CGS-2026-0412',
    studentName: 'Ali Raza',
    studentNameUr: 'علی رضا',
    guardianName: 'Fatima Raza',
    guardianPhone: '+923005550192',
  });

  await seedTenant({
    subscriptionId: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    slug: 'beaconhouse-tech',
    name: 'Beaconhouse Tech College',
    academicMode: AcademicMode.COLLEGE_UNIVERSITY,
    planCode: 'CAMPUS_PRO',
    maxStudents: 4000,
    maxTeachers: 350,
    maxStorageBytes: BigInt(500) * BigInt(1024 * 1024 * 1024),
    enabledModules: ['LIBRARY', 'TRANSPORT', 'HOSTEL', 'SSO'],
    adminEmail: 'dean@btc.edu.pk',
    adminName: 'Dr. Kamran Siddiqui',
    adminPhone: '+923211234567',
    campusName: 'Johar Town Computing Campus',
    campusCode: 'JTC',
    deptName: 'Department of Computer Science',
    deptCode: 'CS',
    programName: 'BS Computer Science',
    degreeType: DegreeType.BS,
    className: 'BSCS Semester 1',
    sectionName: 'Morning',
    subjectCode: 'CS-101',
    subjectName: 'Programming Fundamentals',
    studentAdmNo: 'BTC-2026-0001',
    studentName: 'Hamza Tariq',
    studentNameUr: 'حمزہ طارق',
    guardianName: 'Tariq Iqbal',
    guardianPhone: '+923214445566',
  });

  console.log('Milestone 2 Seed completed: K-12 School & College demo tenants');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
