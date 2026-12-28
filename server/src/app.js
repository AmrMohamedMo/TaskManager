import { errorHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { notFound } from './middleware/notFound.js';
import cookieParser from 'cookie-parser';
import { logger } from './utils/logger.js';
import apiRouter from './routes/index.js';
import { env } from './config/env.js';
import pinoHttp from 'pino-http';
import mongoose from 'mongoose';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

const app = express();

if (env.NODE_ENV === 'production') app.set('trust proxy', 1);

app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === '/health' } }));
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
// السطر ده بيضيف Middleware مسؤول عن قراءة بيانات JSON القادمة في Request Body، مع تحديد أقصى حجم لها بـ 10KB.
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
/*
ليه بنعمل Endpoint بالشكل ده؟
شركات الاستضافة وأدوات مراقبة السيرفرات ممكن تطلب /health بشكل دوري علشان تعرف:
- هل التطبيق شغال؟
- هل قاعدة البيانات متصلة؟
- هل التطبيق جاهز لاستقبال الطلبات؟
ملحوظة مهمة: الكود الحالي بيفحص اتصال MongoDB فقط، مش كل أجزاء التطبيق. وده اسمه Health Check بسيط.
*/
app.get('/health', (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    db: dbConnected ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  });
});

app.use('/api/v1', apiLimiter, apiRouter);
app.use(notFound);
app.use(errorHandler);

export default app;
