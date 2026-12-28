import { Router } from 'express';
import { register } from '../controllers/auth.controller.js';
import { validate } from './../middleware/validate.js';
import { authLimiter } from './../middleware/rateLimiter.js';
import { registerSchema } from './../validators/auth.validator.js';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);

export default router;
