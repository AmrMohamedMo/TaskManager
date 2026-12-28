import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';

const SALT_ROUNDS = 10;

/*
بدل ما نعمل "هل الإيميل موجود؟" 
وبعدين ننشئ 
(وده ممكن يفشل لو طلبين جم مع بعض)،
 بنعتمد على الـ unique index ونمسك الخطأ.

   // client send password
  // bcrypt hashing pass and put a salt string to make it hard hacked
  // مهم: الـ Hashing مش Encryption؛ مش بنقدر نرجع منه كلمة المرور الأصلية.

      // أما لو حصل خطأ مختلف، بنعيد رميه باستخدام:


      الرسالة واحدة في الحالتين (إيميل غلط أو باسورد غلط)، فمفيش حد يقدر يعرف إيميل مسجّل ولا لأ. وده نفس معيار US-2.
*/

const DUMMY_HASH = bcrypt.hashSync('timing-attack-dummy-password', SALT_ROUNDS);

export async function registerUser({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    return await User.create({ name, email, passwordHash });
  } catch (err) {
    if (err?.code === 11000) {
      throw new AppError(409, 'CONFLICT', 'Email already in use');
    }
    throw err;
  }
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash');

  const isValid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !isValid) {
    throw new AppError(401, 'UNAUTHORIZED', 'Invalid email or password');
  }

  return user;
}
