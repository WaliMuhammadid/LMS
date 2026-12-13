import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateAcademicYearDto,
  CreateCampusDto,
  CreateClassDto,
  CreateCourseOfferingDto,
  CreateDepartmentDto,
  CreateProgramDto,
  CreateSectionDto,
  CreateSubjectDto,
  CreateTermDto,
  CreateTimetableSlotDto,
} from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AcademicsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Returns the full academic hierarchy overview for the active tenant.
   */
  async getOverview(tenantId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const [campuses, departments, programs, classes, sections, subjects, academicYears] =
        await Promise.all([
          tx.campus.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
          tx.department.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
          tx.program.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
          tx.class.findMany({
            where: { tenantId },
            include: { sections: true },
            orderBy: { levelOrder: 'asc' },
          }),
          tx.section.findMany({ where: { tenantId }, include: { class: true } }),
          tx.subject.findMany({ where: { tenantId }, orderBy: { code: 'asc' } }),
          tx.academicYear.findMany({
            where: { tenantId },
            include: { terms: true },
            orderBy: { startDate: 'desc' },
          }),
        ]);

      return { campuses, departments, programs, classes, sections, subjects, academicYears };
    });
  }

  /** Creates a campus for the institution. */
  async createCampus(tenantId: string, actorUserId: string, dto: CreateCampusDto) {
    const campus = await this.prisma.withTenant(tenantId, (tx) =>
      tx.campus.create({ data: { tenantId, ...dto } }),
    );
    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'CAMPUS_CREATED',
      entityType: 'Campus',
      entityId: campus.id,
      afterJson: dto,
    });
    return campus;
  }

  /** Creates a department under a campus. */
  async createDepartment(tenantId: string, dto: CreateDepartmentDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.department.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Creates an academic program under a department. */
  async createProgram(tenantId: string, dto: CreateProgramDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.program.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Creates a class/grade/semester level. */
  async createClass(tenantId: string, dto: CreateClassDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.class.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Creates a section within a class. */
  async createSection(tenantId: string, dto: CreateSectionDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.section.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Creates a subject/course definition. */
  async createSubject(tenantId: string, dto: CreateSubjectDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.subject.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Creates an academic year and optionally activates it. */
  async createAcademicYear(tenantId: string, dto: CreateAcademicYearDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      if (dto.isActive) {
        await tx.academicYear.updateMany({ where: { tenantId }, data: { isActive: false } });
      }
      return tx.academicYear.create({
        data: {
          tenantId,
          name: dto.name,
          startDate: new Date(dto.startDate),
          endDate: new Date(dto.endDate),
          isActive: dto.isActive,
        },
      });
    });
  }

  /** Creates a term or semester under an academic year. */
  async createTerm(tenantId: string, dto: CreateTermDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      if (dto.isActive) {
        await tx.term.updateMany({
          where: { tenantId, academicYearId: dto.academicYearId },
          data: { isActive: false },
        });
      }
      return tx.term.create({
        data: {
          tenantId,
          academicYearId: dto.academicYearId,
          name: dto.name,
          startDate: new Date(dto.startDate),
          endDate: new Date(dto.endDate),
          isActive: dto.isActive,
        },
      });
    });
  }

  /** Creates a course offering assigning a subject and teacher to a section/term. */
  async createCourseOffering(tenantId: string, dto: CreateCourseOfferingDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.courseOffering.create({ data: { tenantId, ...dto } }),
    );
  }

  /** Lists weekly timetable slots, optionally filtered by sectionId. */
  async listTimetable(tenantId: string, sectionId?: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.timetableSlot.findMany({
        where: {
          tenantId,
          ...(sectionId ? { courseOffering: { sectionId } } : {}),
        },
        include: {
          courseOffering: {
            include: { subject: true, section: { include: { class: true } } },
          },
        },
        orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
      }),
    );
  }

  /**
   * Adds a timetable period slot after validating that neither the room nor the
   * assigned teacher/section is already booked in an overlapping time interval.
   */
  async createTimetableSlot(tenantId: string, dto: CreateTimetableSlotDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const offering = await tx.courseOffering.findFirst({
        where: { id: dto.courseOfferingId, tenantId },
      });
      if (!offering) {
        throw new NotFoundException({
          code: 'OFFERING_NOT_FOUND',
          message: 'Course offering not found.',
        });
      }

      const sameDaySlots = await tx.timetableSlot.findMany({
        where: { tenantId, dayOfWeek: dto.dayOfWeek },
        include: { courseOffering: { include: { section: true } } },
      });

      const overlapping = sameDaySlots.filter(
        (slot) => dto.startTime < slot.endTime && dto.endTime > slot.startTime,
      );

      for (const slot of overlapping) {
        if (slot.roomName.toLowerCase() === dto.roomName.toLowerCase()) {
          throw new ConflictException({
            code: 'TIMETABLE_ROOM_CONFLICT',
            message: `Room ${dto.roomName} is already booked (${slot.startTime}-${slot.endTime}).`,
          });
        }
        if (
          offering.teacherName &&
          slot.courseOffering.teacherName &&
          slot.courseOffering.teacherName.toLowerCase() === offering.teacherName.toLowerCase()
        ) {
          throw new ConflictException({
            code: 'TIMETABLE_TEACHER_CONFLICT',
            message: `Teacher ${offering.teacherName} is busy in section ${slot.courseOffering.section.name}.`,
          });
        }
        if (slot.courseOffering.sectionId === offering.sectionId) {
          throw new ConflictException({
            code: 'TIMETABLE_SECTION_CONFLICT',
            message: 'This section already has a class scheduled in that time slot.',
          });
        }
      }

      return tx.timetableSlot.create({
        data: {
          tenantId,
          courseOfferingId: dto.courseOfferingId,
          dayOfWeek: dto.dayOfWeek,
          startTime: dto.startTime,
          endTime: dto.endTime,
          roomName: dto.roomName,
        },
      });
    });
  }
}
