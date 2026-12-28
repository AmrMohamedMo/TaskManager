import { rateLimit } from 'express-rate-limit';
import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

/*
  ده Rate Limiting Middleware 
  بيحدد عدد الطلبات المسموح بها خلال فترة زمنية معينة،
  لحماية الـ Authentication endpoints 
  من الطلبات المتكررة ومحاولات تخمين كلمات المرور 
  (Brute Force).
  - windowMs: مدة النافذة 15 دقيقة.
- limit: 10: بحد أقصى 10 طلبات خلال الـ 15 دقيقة.
- standardHeaders: إرسال معلومات Rate Limit في HTTP Headers.
- legacyHeaders: false: تعطيل الـ Headers القديمة.
استخدامه
router.post('/login', authLimiter, loginController);
router.post('/register', authLimiter, registerController);


أي طلب يمر على authLimiter قبل الوصول إلى الـ Controller.

الخلاصة: authLimiter Middleware بيحمي مسارات تسجيل الدخول والتسجيل من كثرة الطلبات.

ملحوظة: الحد غالبًا بيُحسب لكل IP، حسب إعدادات keyGenerator والـ proxy configuration.
*/

const handler = (_req, _res, next) =>
  next(new AppError(429, 'RATE_LIMITED', 'Too many requests, please try again later'));

const base = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler,
  skip: () => env.NODE_ENV === 'test',
};

export const apiLimiter = rateLimit({
  ...base,
  limit: 100,
});

export const authLimiter = rateLimit({
  ...base,
  limit: 10,
});
