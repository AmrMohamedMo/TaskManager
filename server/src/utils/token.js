import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/*
// الكود ده مسؤول عن إنشاء JWT Token وإرساله للمتصفح داخل Cookie بعد تسجيل الدخول.
export const COOKIE_NAME = 'token';
// create/generate token
export function signToken(userId) {
  // to create token with jwt jwt must recieve 3 things
  // - الـ Payload هي البيانات التي نضعها داخل التوكن.
  return jwt.sign(
    // 1- sub اختصار Subject. تمثل هوية صاحب التوكن، وهنا هي userId.
    { sub: userId },
    // 2- Secret مفتاح سري يستخدم لتوقيع التوكن.
    env.JWT_SECRET,
    // 3- Options
    {
      // - تعتمد على مفتاح سري مشترك خوارزمية توقيع التوكن.
      algorithm: 'HS256',
      // مدة صلاحية التوكن
      expiresIn: `${env.JWT_EXPIRES_DAYS}d`,
    }
  );
}



الدالة تستقبل:
- res: استجابة Express التي سنرسلها للمتصفح.
- token: التوكن الذي أنشأناه في الدالة السابقة.
ثم تستخدم res.cookie() لإرسال Cookie للمتصفح.
شرح الخيارات
الخيار	وظيفته
httpOnly: true	يمنع JavaScript في المتصفح من قراءة الـ Cookie مباشرة.
secure	يرسل الـ Cookie عبر HTTPS فقط في Production.
sameSite: 'lax'	يقلل إرسال الـ Cookie في طلبات المواقع الخارجية، ويساعد في الحماية من CSRF.
maxAge	يحدد مدة بقاء الـ Cookie بالـ Milliseconds.
*/

export const COOKIE_NAME = 'token';

const baseCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
};

export function signToken(userId) {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: `${env.JWT_EXPIRES_DAYS}d`,
  });
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    ...baseCookieOptions,
    maxAge: env.JWT_EXPIRES_DAYS * 24 * 60 * 60 * 1000,
  });
}
/*
بنجمّع إعدادات الـ cookie في مكان واحد، لأن المتصفح مش بيمسح cookie إلا لو الـ path والـ sameSite والـ secure متطابقين مع اللي اتعملت بيه.
*/
export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, baseCookieOptions);
}
