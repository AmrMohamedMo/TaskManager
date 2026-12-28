import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';

const user = { name: 'Ahmed Ali', email: 'ahmed@example.com', password: 'Secret123' };
const login = (body) => request(app).post('/api/v1/auth/login').send(body);

describe('POST /api/v1/auth/login', () => {
  beforeEach(async () => {
    await request(app).post('/api/v1/auth/register').send(user);
  });

  it('logs in with valid credentials and sets the auth cookie', async () => {
    const res = await login({ email: user.email, password: user.password });

    expect(res.status).toBe(200);
    expect(res.body.data.user).toEqual({
      id: expect.any(String),
      name: 'Ahmed Ali',
      email: 'ahmed@example.com',
    });
    expect(res.headers['set-cookie'][0]).toMatch(/^token=.+HttpOnly/i);
    expect(JSON.stringify(res.body)).not.toMatch(/password/i);
  });

  it('treats the email as case-insensitive', async () => {
    const res = await login({ email: 'AHMED@Example.com', password: user.password });

    expect(res.status).toBe(200);
  });

  it('returns a generic 401 for a wrong password, without a cookie', async () => {
    const res = await login({ email: user.email, password: 'WrongPassword1' });

    expect(res.status).toBe(401);
    expect(res.body.error).toMatchObject({
      code: 'UNAUTHORIZED',
      message: 'Invalid email or password',
    });
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('returns the exact same response for an unknown email (no user enumeration)', async () => {
    const wrongPassword = await login({ email: user.email, password: 'WrongPassword1' });
    const unknownEmail = await login({ email: 'nobody@example.com', password: 'WrongPassword1' });

    expect(unknownEmail.status).toBe(401);
    expect(unknownEmail.body).toEqual(wrongPassword.body);
  });

  it.each([
    ['missing password', { email: 'ahmed@example.com' }],
    ['empty password', { email: 'ahmed@example.com', password: '' }],
    ['invalid email', { email: 'not-an-email', password: 'Secret123' }],
    ['empty body', {}],
  ])('returns 400 for %s', async (_label, body) => {
    const res = await login(body);

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
