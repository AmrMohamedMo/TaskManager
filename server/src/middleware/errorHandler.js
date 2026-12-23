import { logger } from '../utils/logger.js';
import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';
import mongoose from 'mongoose';
import { ZodError } from 'zod';

function toAppError(err) {
  if (err instanceof AppError) return err;

  if (err instanceof ZodError) {
    return new AppError(
      400,
      'VALIDATION_ERROR',
      'Invalid input',
      err.issues.map((i) => ({
        field: i.path.join('.'),
        message: i.message,
      }))
    );
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return new AppError(
      400,
      'VALIDATION_ERROR',
      'Invalid input',
      Object.values(err.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }))
    );
  }

  if (err instanceof mongoose.Error.CastError) {
    return new AppError(400, 'VALIDATION_ERROR', 'Invalid input', [
      {
        field: err.path,
        message: `Invalid ${err.kind}`,
      },
    ]);
  }

  if (err?.code === 11000) {
    return new AppError(409, 'CONFLICT', 'Resource already exist');
  }

  if (err?.type === 'entity.parse.failed') {
    return new AppError(400, 'VALIDATION_ERROR', 'Request body too large');
  }

  return null;
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const known = toAppError(err);

  if (known) {
    return res.status(known.statusCode).json({
      error: {
        code: known.code,
        message: known.message,
        ...(known.details && { details: known.details }),
      },
    });
  }

  (req.log ?? logger).error({ err }, 'Unhandled error');

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: env.NODE_ENV === 'production' ? 'Something went wrong' : err.message,
    },
  });
}
