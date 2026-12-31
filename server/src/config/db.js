import { logger } from '../utils/logger.js';
import mongoose from 'mongoose';
import { env } from './env.js';
// "dev": "nodemon --legacy-watch --exec \"node --env-file=../.env\" src/server.js",;
export async function connectDB() {
  await mongoose.connect(env.MONGODB_URI);
  logger.info('MongoDB connected');
}
