import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Prisma, PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  /**
   * Connects the Prisma client pool when the NestJS module initializes.
   */
  async onModuleInit(): Promise<void> {
    if (process.env.SKIP_DB_CONNECT !== 'true') {
      await this.$connect();
    }
  }

  /**
   * Closes the Prisma client pool cleanly on application shutdown.
   */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  /**
   * Executes a database callback inside a transaction with PostgreSQL RLS
   * scoped strictly to the provided tenantId.
   */
  async withTenant<T>(
    tenantId: string,
    fn: (tx: Prisma.TransactionClient) => Promise<T>,
  ): Promise<T> {
    return this.$transaction(async (tx) => {
      await tx.$executeRawUnsafe('SET LOCAL ROLE lms_app');
      await tx.$executeRaw`SELECT set_config('app.bypass_rls', 'false', true)`;
      await tx.$executeRaw`SELECT set_config('app.current_tenant_id', ${tenantId}, true)`;
      return fn(tx);
    });
  }

  /**
   * Executes a system-level callback (e.g., host resolution or provisioning)
   * with RLS explicitly bypassed inside a bounded transaction.
   */
  async withSystemBypass<T>(fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
    return this.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT set_config('app.bypass_rls', 'true', true)`;
      return fn(tx);
    });
  }
}
