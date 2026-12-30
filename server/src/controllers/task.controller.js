import * as taskService from '../services/task.service.js';
import { toPublicTask } from '../utils/serializers.js';

export async function create(req, res) {
  const task = await taskService.createTask(req.user.id, req.body);
  res.status(201).json({ data: toPublicTask(task) });
}

export async function list(req, res) {
  const { page, limit } = req.validateQuery;
  const { tasks, total } = await taskService.listTasks(req.user.id, { page, limit });
  res.json({
    data: tasks.map(toPublicTask),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function getOne(req, res) {
  const task = await taskService.getTask(req.user.id, req.params.id);
  res.json({ data: toPublicTask(task) });
}

export async function update(req, res) {
  const task = await taskService.updateTask(req.user.id, req.params.id, req.body);
  res.json({ data: toPublicTask(task) });
}

export async function remove(req, res) {
  await taskService.deleteTask(req.user.id, req.params.id);
  res.status(204).end();
}
