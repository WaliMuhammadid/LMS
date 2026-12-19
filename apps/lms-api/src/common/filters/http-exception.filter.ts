import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  /**
   * Formats all uncaught and HTTP exceptions into the standard API error envelope.
   */
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request & { requestId?: string }>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    if (status >= 500) {
      console.error('[HttpExceptionFilter 500]', exception);
    }

    const rawBody = exception instanceof HttpException ? exception.getResponse() : null;
    let code = 'INTERNAL_ERROR';
    let message = 'An unexpected error occurred.';
    let details: Record<string, unknown> | undefined;

    if (typeof rawBody === 'string') {
      message = rawBody;
    } else if (rawBody && typeof rawBody === 'object') {
      const bodyObj = rawBody as Record<string, unknown>;
      code = typeof bodyObj.code === 'string' ? bodyObj.code : HttpStatus[status] ?? 'ERROR';
      message = typeof bodyObj.message === 'string' ? bodyObj.message : message;
      if (bodyObj.details && typeof bodyObj.details === 'object') {
        details = bodyObj.details as Record<string, unknown>;
      }
    }

    response.status(status).json({
      success: false,
      error: { code, message, ...(details ? { details } : {}) },
      requestId: request.requestId ?? 'req_unknown',
    });
  }
}
