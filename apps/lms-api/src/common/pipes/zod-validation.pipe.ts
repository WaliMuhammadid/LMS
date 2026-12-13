import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import type { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe<T> implements PipeTransform {
  constructor(private readonly schema: ZodSchema<T>) {}

  /**
   * Validates incoming request payloads against a shared Zod schema.
   */
  transform(value: unknown): T {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException({
        code: 'VALIDATION_ERROR',
        message: result.error.issues[0]?.message ?? 'Invalid request payload',
        details: { issues: result.error.issues },
      });
    }
    return result.data;
  }
}
