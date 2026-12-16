import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreateLibraryBookDto,
  IssueLibraryBookDto,
  ReturnLibraryBookDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

const LIBRARY_ADMIN_ROLES = new Set(['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'LIBRARIAN']);

@Injectable()
export class LibraryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listBooks(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.libraryBook.findMany({ where: { tenantId }, orderBy: { title: 'asc' } }),
    );
  }

  async addBook(tenantId: string, caller: AuthenticatedUserContext, dto: CreateLibraryBookDto) {
    const book = await this.prisma.withTenant(tenantId, (tx) =>
      tx.libraryBook.create({
        data: {
          tenantId,
          isbn: dto.isbn,
          title: dto.title,
          author: dto.author,
          category: dto.category,
          totalCopies: dto.totalCopies,
          availableCopies: dto.totalCopies,
        },
      }),
    );

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'LIBRARY_BOOK_ADDED',
      entityType: 'LibraryBook',
      entityId: book.id,
      afterJson: { isbn: book.isbn, title: book.title, totalCopies: book.totalCopies },
    });

    return book;
  }

  async listLoans(tenantId: string, caller: AuthenticatedUserContext) {
    const isStaff = caller.roles.some((r) => LIBRARY_ADMIN_ROLES.has(r));
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.libraryLoan.findMany({
        where: {
          tenantId,
          ...(isStaff ? {} : { borrowerUserId: caller.userId }),
        },
        include: { book: { select: { isbn: true, title: true, author: true } } },
        orderBy: { issuedAt: 'desc' },
      }),
    );
  }

  async issueBook(tenantId: string, caller: AuthenticatedUserContext, dto: IssueLibraryBookDto) {
    const loan = await this.prisma.withTenant(tenantId, async (tx) => {
      const book = await tx.libraryBook.findFirst({ where: { id: dto.bookId, tenantId } });
      if (!book) {
        throw new NotFoundException({ code: 'BOOK_NOT_FOUND', message: 'Book not found.' });
      }
      if (book.availableCopies < 1) {
        throw new BadRequestException({ code: 'NO_COPIES_AVAILABLE', message: 'No copies available.' });
      }

      await tx.libraryBook.update({
        where: { id: book.id },
        data: { availableCopies: { decrement: 1 } },
      });

      return tx.libraryLoan.create({
        data: {
          tenantId,
          bookId: book.id,
          borrowerUserId: dto.borrowerUserId,
          borrowerName: dto.borrowerName,
          borrowerRole: dto.borrowerRole,
          dueDate: new Date(dto.dueDate),
          status: 'ISSUED',
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'LIBRARY_BOOK_ISSUED',
      entityType: 'LibraryLoan',
      entityId: loan.id,
      afterJson: { bookId: dto.bookId, borrowerUserId: dto.borrowerUserId },
    });

    return loan;
  }

  async returnBook(
    tenantId: string,
    caller: AuthenticatedUserContext,
    loanId: string,
    dto: ReturnLibraryBookDto,
  ) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const loan = await tx.libraryLoan.findFirst({ where: { id: loanId, tenantId } });
      if (!loan) {
        throw new NotFoundException({ code: 'LOAN_NOT_FOUND', message: 'Library loan not found.' });
      }
      if (loan.status === 'RETURNED') {
        throw new BadRequestException({ code: 'LOAN_ALREADY_RETURNED', message: 'Book already returned.' });
      }

      await tx.libraryBook.update({
        where: { id: loan.bookId },
        data: { availableCopies: { increment: 1 } },
      });

      return tx.libraryLoan.update({
        where: { id: loanId },
        data: {
          status: 'RETURNED',
          returnedAt: new Date(),
          finePaisa: dto.finePaisa,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'LIBRARY_BOOK_RETURNED',
      entityType: 'LibraryLoan',
      entityId: loanId,
      afterJson: { finePaisa: dto.finePaisa, reason: dto.reason ?? null },
    });

    return updated;
  }
}
