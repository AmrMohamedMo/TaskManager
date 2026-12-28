import { registerUser } from '../services/auth.service.js';
import { signToken, setAuthCookie } from '../utils/token.js';
import { toPublicUser } from '../utils/serializers.js';

export async function register(req, res) {
  // 1. create user
  const user = await registerUser(req.body);
  // 2. create token
  setAuthCookie(res, signToken(user.id));
  // 3. return respnse
  res.status(201).json({
    data: {
      user: toPublicUser(user),
    },
  });
}
