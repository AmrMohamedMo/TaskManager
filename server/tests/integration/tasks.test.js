import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { Task } from '../../src/models/Task.js';
import { Category } from '../../src/models/Category.js';
import { registerAgent } from '../helpers.js';
const BASE = '/api/v1/tasks';
const MISSING_ID = '665f1f77bcf86cd799439011';

let alice;
let bob;

beforeEach(async () => {
  alice = await registerAgent();
  bob = await registerAgent();
});

const createTask = (who, body = {}) =>
  who.agent.post(BASE).send({ title: 'Write report', ...body });

describe('authentication', () => {
  it.each([
    ['get', BASE],
    ['post', BASE],
    ['get', `${BASE}/${MISSING_ID}`],
    ['patch', `${BASE}/${MISSING_ID}`],
    ['delete', `${BASE}/${MISSING_ID}`],
  ])('%s %s returns 401 without a session', async (method, url) => {
    const res = await request(app)[method](url);
    expect(res.status).toBe(401);
  });
});

describe('POST /tasks', () => {
  it('creates a task with defaults when only a title is given', async () => {
    const res = await createTask(alice);

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      id: expect.any(String),
      title: 'Write report',
      description: '',
      status: 'todo',
      priority: 'medium',
      dueDate: null,
      completedAt: null,
      isOverdue: false,
      category: null,
    });
  });

  it('saves optional fields, including an owned category', async () => {
    const category = await Category.create({ user: alice.user.id, name: 'Work' });
    const res = await createTask(alice, {
      description: 'Q4 numbers',
      priority: 'high',
      dueDate: '2030-12-25',
      category: category.id,
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      description: 'Q4 numbers',
      priority: 'high',
      dueDate: '2030-12-25T00:00:00.000Z',
      category: { id: category.id, name: 'Work' },
    });
  });

  it('sets completedAt when created as done', async () => {
    const res = await createTask(alice, { status: 'done' });

    expect(res.body.data.completedAt).toEqual(expect.any(String));
  });

  it.each([
    ['empty title', { title: '' }, 'title'],
    ['whitespace-only title', { title: '   ' }, 'title'],
    ['title over 120 chars', { title: 'a'.repeat(121) }, 'title'],
    ['invalid status', { status: 'finished' }, 'status'],
    ['invalid priority', { priority: 'urgent' }, 'priority'],
    ['invalid due date', { dueDate: 'tomorrow-ish' }, 'dueDate'],
    ['malformed category id', { category: 'abc' }, 'category'],
    ['unknown category', { category: MISSING_ID }, 'category'],
  ])('returns 400 for %s', async (_label, override, field) => {
    const res = await createTask(alice, override);

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.map((d) => d.field)).toContain(field);
    expect(await Task.countDocuments()).toBe(0);
  });

  it("rejects another user's category", async () => {
    const bobsCategory = await Category.create({ user: bob.user.id, name: 'Private' });
    const res = await createTask(alice, { category: bobsCategory.id });

    expect(res.status).toBe(400);
    expect(res.body.error.details[0].field).toBe('category');
  });

  it('ignores protected fields sent in the body', async () => {
    const res = await createTask(alice, {
      user: bob.user.id,
      completedAt: '2020-01-01',
      isOverdue: true,
    });
    const saved = await Task.findById(res.body.data.id);

    expect(res.status).toBe(201);
    expect(String(saved.user)).toBe(alice.user.id);
    expect(saved.completedAt).toBeNull();
  });
});

describe('GET /tasks', () => {
  it('returns an empty page when the user has no tasks', async () => {
    const res = await alice.agent.get(BASE);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      data: [],
      meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
    });
  });

  it('returns only my tasks, newest first', async () => {
    await createTask(alice, { title: 'first' });
    await createTask(alice, { title: 'second' });
    await createTask(bob, { title: "bob's task" });

    const res = await alice.agent.get(BASE);

    expect(res.body.data.map((t) => t.title)).toEqual(['second', 'first']);
    expect(res.body.meta.total).toBe(2);
  });

  it('paginates', async () => {
    for (const title of ['a', 'b', 'c']) await createTask(alice, { title });

    const res = await alice.agent.get(`${BASE}?page=2&limit=2`);

    expect(res.body.data).toHaveLength(1);
    expect(res.body.meta).toEqual({ page: 2, limit: 2, total: 3, totalPages: 2 });
  });

  it.each(['limit=0', 'limit=51', 'page=0', 'page=abc'])('returns 400 for %s', async (query) => {
    const res = await alice.agent.get(`${BASE}?${query}`);

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('GET /tasks/:id', () => {
  it('returns the task', async () => {
    const { body } = await createTask(alice);
    const res = await alice.agent.get(`${BASE}/${body.data.id}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(body.data.id);
  });

  it("returns 404 for another user's task", async () => {
    const { body } = await createTask(bob);
    const res = await alice.agent.get(`${BASE}/${body.data.id}`);

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('returns 404 for a task that does not exist', async () => {
    const res = await alice.agent.get(`${BASE}/${MISSING_ID}`);

    expect(res.status).toBe(404);
  });

  it('returns 400 for a malformed id', async () => {
    const res = await alice.agent.get(`${BASE}/not-an-id`);

    expect(res.status).toBe(400);
  });
});

describe('PATCH /tasks/:id', () => {
  it('updates only the fields that were sent', async () => {
    const { body } = await createTask(alice, { description: 'keep me' });
    const res = await alice.agent.patch(`${BASE}/${body.data.id}`).send({ title: 'New title' });

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ title: 'New title', description: 'keep me' });
  });

  it('sets completedAt when done and clears it when moved back', async () => {
    const { body } = await createTask(alice);
    const url = `${BASE}/${body.data.id}`;

    const done = await alice.agent.patch(url).send({ status: 'done' });
    expect(done.body.data.completedAt).toEqual(expect.any(String));

    const reopened = await alice.agent.patch(url).send({ status: 'in_progress' });
    expect(reopened.body.data.status).toBe('in_progress');
    expect(reopened.body.data.completedAt).toBeNull();
  });

  it('keeps the original completedAt when done is sent again', async () => {
    const { body } = await createTask(alice);
    const url = `${BASE}/${body.data.id}`;

    const first = await alice.agent.patch(url).send({ status: 'done' });
    const second = await alice.agent.patch(url).send({ status: 'done' });

    expect(second.body.data.completedAt).toBe(first.body.data.completedAt);
  });

  it('clears dueDate and category when set to null', async () => {
    const category = await Category.create({ user: alice.user.id, name: 'Work' });
    const { body } = await createTask(alice, { dueDate: '2030-01-01', category: category.id });

    const res = await alice.agent
      .patch(`${BASE}/${body.data.id}`)
      .send({ dueDate: null, category: null });

    expect(res.body.data.dueDate).toBeNull();
    expect(res.body.data.category).toBeNull();
  });

  it("returns 404 and changes nothing for another user's task", async () => {
    const { body } = await createTask(bob, { title: 'original' });
    const res = await alice.agent.patch(`${BASE}/${body.data.id}`).send({ title: 'hacked' });

    expect(res.status).toBe(404);
    expect((await Task.findById(body.data.id)).title).toBe('original');
  });

  it('returns 400 for an empty body or invalid values', async () => {
    const { body } = await createTask(alice);
    const url = `${BASE}/${body.data.id}`;

    expect((await alice.agent.patch(url).send({})).status).toBe(400);
    expect((await alice.agent.patch(url).send({ status: 'nope' })).status).toBe(400);
    expect((await alice.agent.patch(url).send({ title: '' })).status).toBe(400);
  });

  it('cannot change the owner', async () => {
    const { body } = await createTask(alice);
    await alice.agent.patch(`${BASE}/${body.data.id}`).send({ title: 'x', user: bob.user.id });

    expect(String((await Task.findById(body.data.id)).user)).toBe(alice.user.id);
  });
});

describe('DELETE /tasks/:id', () => {
  it('deletes the task', async () => {
    const { body } = await createTask(alice);
    const url = `${BASE}/${body.data.id}`;

    expect((await alice.agent.delete(url)).status).toBe(204);
    expect((await alice.agent.get(url)).status).toBe(404);
  });

  it("returns 404 and keeps another user's task", async () => {
    const { body } = await createTask(bob);
    const res = await alice.agent.delete(`${BASE}/${body.data.id}`);

    expect(res.status).toBe(404);
    expect(await Task.countDocuments()).toBe(1);
  });
});

describe('isOverdue', () => {
  it('is true for a past due date, and false when done', async () => {
    const overdue = await createTask(alice, { dueDate: '2020-01-01' });
    expect(overdue.body.data.isOverdue).toBe(true);

    const done = await alice.agent
      .patch(`${BASE}/${overdue.body.data.id}`)
      .send({ status: 'done' });
    expect(done.body.data.isOverdue).toBe(false);
  });

  it('is false for a task due today or later', async () => {
    const today = new Date().toISOString().slice(0, 10);

    expect((await createTask(alice, { dueDate: today })).body.data.isOverdue).toBe(false);
    expect((await createTask(alice, { dueDate: '2099-01-01' })).body.data.isOverdue).toBe(false);
  });
});
