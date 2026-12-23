import { rateLimit } from 'express-rate-limit';
import { AppError } from '../utils/AppError.js';

const handler = (_req, _res, next) =>
  next(new AppError(429, 'RATE_LIMITED', 'Too many requests, please try again later'));

const base = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler,
};

export const apiLimiter = rateLimit({
  ...base,
  limit: 100,
});

export const authLimiter = rateLimit({
  ...base,
  limit: 10,
});
