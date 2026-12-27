import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
} from '@nestjs/common';

import { type Response } from 'express';

import { ExceptionHandlerService } from 'src/engine/core-modules/exception-handler/exception-handler.service';
import { shouldCaptureException } from 'src/engine/utils/global-exception-handler.util';

@Catch()
export class UnhandledExceptionFilter implements ExceptionFilter {
  constructor(
    private readonly exceptionHandlerService: ExceptionHandlerService,
  ) {}

  // oxlint-disable-next-line typescript/no-explicit-any
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (!response.header || response.headersSent) {
      return;
    }

    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    if (shouldCaptureException(exception, status)) {
      this.exceptionHandlerService.captureExceptions([exception]);
    }

    response.status(status).json(exception.response ?? exception.message);
  }
}
