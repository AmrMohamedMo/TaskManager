import { describe, it, expect } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../../src/app.js';
import { User } from '../../src/models/User.js';

const validUser = { name: 'Ahmed Ali', email: 'ahmed@example.com', password: 'Secret123' };
const register = (body) => request(app).post('/api/v1/auth/register').send(body);

describe('POST /api/v1/auth/register', () => {
  it('creates the user and returns 201 with public fields only', async () => {
    const res = await register(validUser);

    expect(res.status).toBe(201);
    expect(res.body.data.user).toEqual({
      id: expect.any(String),
      name: 'Ahmed Ali',
      email: 'ahmed@example.com',
    });
    expect(JSON.stringify(res.body)).not.toMatch(/password/i);
  });

  it('sets a secure httpOnly auth cookie containing a valid JWT', async () => {
    const res = await register(validUser);

    const cookie = res.headers['set-cookie'][0];
    expect(cookie).toMatch(/^token=/);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Lax/i);

    const token = cookie.split(';')[0].replace('token=', '');
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    expect(payload.sub).toBe(res.body.data.user.id);
  });

  it('stores a bcrypt hash, never the plain password', async () => {
    await register(validUser);

    const stored = await User.findOne({ email: validUser.email }).select('+passwordHash');
    expect(stored.passwordHash).not.toBe(validUser.password);
    expect(stored.passwordHash).toMatch(/^\$2[aby]\$/);
  });

  it('normalizes the email to lowercase', async () => {
    const res = await register({ ...validUser, email: '  AHMED@Example.COM ' });

    expect(res.status).toBe(201);
    expect(res.body.data.user.email).toBe('ahmed@example.com');
  });

  it('returns 409 when the email is already used (case-insensitive)', async () => {
    await register(validUser);
    const res = await register({ ...validUser, email: 'AHMED@example.com' });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatchObject({ code: 'CONFLICT', message: 'Email already in use' });
    expect(await User.countDocuments()).toBe(1);
  });

  it.each([
    ['short password', { password: 'short' }, 'password'],
    ['invalid email', { email: 'not-an-email' }, 'email'],
    ['short name', { name: 'A' }, 'name'],
    ['missing password', { password: undefined }, 'password'],
  ])('returns 400 for %s', async (_label, override, field) => {
    const res = await register({ ...validUser, ...override });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.map((d) => d.field)).toContain(field);
    expect(await User.countDocuments()).toBe(0);
  });

  it('ignores unexpected fields in the body', async () => {
    const res = await register({ ...validUser, role: 'admin', _id: '000000000000000000000001' });

    expect(res.status).toBe(201);
    expect(res.body.data.user.id).not.toBe('000000000000000000000001');
  });
});
