import { registerUser, loginUser } from '../services/auth.service.js';
import { signToken, setAuthCookie, clearAuthCookie } from '../utils/token.js';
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

export async function login(req, res) {
  const user = await loginUser(req.body);
  setAuthCookie(res, signToken(user.id));
  res.status(200).json({ data: { user: toPublicUser(user) } });
}

export function logout(_req, res) {
  clearAuthCookie(res);
  res.status(204).end();
}

export function me(req, res) {
  res.status(200).json({ data: { user: toPublicUser(req.user) } });
}
