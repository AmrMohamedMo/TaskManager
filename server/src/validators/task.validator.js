import { isObjectId } from '../utils/objectId.js';
import { z } from 'zod';

/*
بنسيب الـ defaults
 (status وpriority وdescription) لـ Mongoose، عشان نفس القيم متتكتبش في مكانين.
  وأي حقل مش معرّف هنا (زي user أو completedAt) Zod 
بيشيله تلقائياً
، وده بيمنع إن العميل يبعت حقل ويتحكم في بيانات مش بتاعته (mass assignment).
*/

const title = z.string().trim().min(1, 'Title is required').max(120, 'Title is too long');
const description = z.string().trim().max(2000, 'Description is too long');
const status = z.enum(['todo', 'in_progress', 'done']);
const priority = z.enum(['low', 'medium', 'high']);

const dueDate = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), 'Invalid date')
  .transform((value) => new Date(value));

const category = z.string().refine(isObjectId, 'Invalid category date');

export const createTaskSchema = z.object({
  title,
  description: description.optional(),
  status: status.optional(),
  priority: priority.optional(),
  dueDate: dueDate.nullable().optional(),
  category: category.nullable().optional(),
});

export const updateTaskSchema = z
  .object({
    title: title.optional(),
    description: description.optional(),
    status: status.optional(),
    priority: priority.optional(),
    dueDate: dueDate.nullable().optional(),
    category: category.nullable().optional(),
  })
  .refine((body) => Object.keys(body).length > 0, { message: 'At least one field is required' });

export const listTasksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
