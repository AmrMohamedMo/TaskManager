import { Router } from 'express';
import { login, logout, me, register } from '../controllers/auth.controller.js';
import { validate } from './../middleware/validate.js';
import { authLimiter } from './../middleware/rateLimiter.js';
import { loginSchema, registerSchema } from './../validators/auth.validator.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', requireAuth, logout);
router.get('/me', requireAuth, me);

export default router;
