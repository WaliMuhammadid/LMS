import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

export interface RecordAuditInput {
  tenantId: string;
  actorUserId?: string | null;
  actorRole?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  beforeJson?: unknown;
  afterJson?: unknown;
  ipAddress?: string | null;
  userAgent?: string | null;
}

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Appends an immutable audit log record inside the tenant's RLS context.
   */
  async record(input: RecordAuditInput): Promise<void> {
    await this.prisma.withTenant(input.tenantId, async (tx) => {
      await tx.auditLog.create({
        data: {
          tenantId: input.tenantId,
          actorUserId: input.actorUserId ?? null,
          actorRole: input.actorRole ?? null,
          action: input.action,
          entityType: input.entityType,
          entityId: input.entityId ?? null,
          beforeJson: input.beforeJson as object | undefined,
          afterJson: input.afterJson as object | undefined,
          ipAddress: input.ipAddress ?? null,
          userAgent: input.userAgent ?? null,
        },
      });
    });
  }

  /**
   * Lists paginated audit logs for the active tenant.
   */
  async list(tenantId: string, page = 1, limit = 25, action?: string) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    const skip = (Math.max(page, 1) - 1) * safeLimit;

    return this.prisma.withTenant(tenantId, async (tx) => {
      const where = action ? { tenantId, action } : { tenantId };
      const [items, total] = await Promise.all([
        tx.auditLog.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip,
          take: safeLimit,
        }),
        tx.auditLog.count({ where }),
      ]);
      return { items, meta: { page, limit: safeLimit, total } };
    });
  }
}
