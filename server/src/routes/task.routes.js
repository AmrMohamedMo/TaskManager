import {
  createTaskSchema,
  listTasksQuerySchema,
  updateTaskSchema,
} from './../validators/task.validator.js';
import { create, getOne, list, remove, update } from '../controllers/task.controller.js';
import { validate, validateId, validateQuery } from './../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import { Router } from 'express';

const router = Router();

router.use(requireAuth);

router
  .route('/')
  .get(validateQuery(listTasksQuerySchema), list)
  .post(validate(createTaskSchema), create);

router
  .route('/:id')
  .all(validateId)
  .get(getOne)
  .patch(validate(updateTaskSchema), update)
  .delete(remove);

export default router;
