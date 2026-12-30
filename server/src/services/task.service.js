import { Task } from './../models/Task.js';
import { Category } from '../models/Category.js';
import { AppError } from './../utils/AppError.js';

const populateCategory = { path: 'category', select: 'name' };

const notFound = () => new AppError(404, 'NOT_FOUND', 'Task not found');

// A category must exist AND belong to the same user
async function assertCategoryOwned(userId, categoryId) {
  if (!categoryId) return;
  const exists = await Category.exists({ _id: categoryId, user: userId });
  if (!exists) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Invalid input', [
      { field: 'category', message: 'Category not found' },
    ]);
  }
}

export async function createTask(userId, data) {
  await assertCategoryOwned(userId, data.category);
  const task = await Task.create({
    ...data,
    user: userId,
    completedAt: data.status === 'done' ? new Date() : null,
  });
  return task.populate(populateCategory);
}

export async function listTasks(userId, { page, limit }) {
  const filter = { user: userId };
  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate(populateCategory),
    Task.countDocuments(filter),
  ]);
  return { tasks, total };
}

export async function getTask(userId, id) {
  const task = await Task.findOne({ _id: id, user: userId }).populate(populateCategory);
  if (!task) throw notFound();
  return task;
}

export async function updateTask(userId, id, data) {
  const task = await Task.findOne({ _id: id, user: userId });
  if (!task) throw notFound();

  await assertCategoryOwned(userId, data.category);
  task.set(data);

  if (data.status !== undefined) {
    task.completedAt = data.status === 'done' ? (task.completedAt ?? new Date()) : null;
  }

  await task.save();
  return task.populate(populateCategory);
}

export async function deleteTask(userId, id) {
  const task = await Task.findOneAndDelete({ _id: id, user: userId });
  if (!task) throw notFound();
}
