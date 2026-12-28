import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: string | string[] =
      exception instanceof HttpException
        ? (exception.getResponse() as any).message ||
          (exception.getResponse() as any).error ||
          exception.message
        : 'Terjadi kesalahan pada server';

    if (typeof message === 'string' && statusCode === 404) {
      message = message || 'Data tidak ditemukan';
    }

    response.status(statusCode).json({
      statusCode,
      path: request.url,
      message,
    });
  }
}
