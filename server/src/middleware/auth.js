import { env } from '../config/env.js';
import { AppError } from './../utils/AppError.js';
import { COOKIE_NAME } from './../utils/token.js';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User } from '../models/User.js';

/*
بنحدد الـ algorithms: ['HS256'] صراحة، فمحدش يقدر يبعت توكن بخوارزمية تانية.
بنجيب المستخدم من قاعدة البيانات في كل طلب، فلو الحساب اتمسح، التوكن القديم يبطل فوراً.
*/

const unauthorized = () => new AppError(401, 'UNAUTHORIZED', 'Authentication required');

export async function requireAuth(req, _res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw unauthorized();

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw unauthorized();
  }

  if (!mongoose.isValidObjectId(payload.sub)) throw unauthorized();

  const user = await User.findById(payload.sub);
  if (!user) throw unauthorized();

  req.user = user;
  next();
}
