import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../../src/app.js';
import { User } from '../../src/models/User.js';

const user = { name: 'Ahmed Ali', email: 'ahmed@example.com', password: 'Secret123' };

let cookie; // "token=<jwt>"
let userId;

beforeEach(async () => {
  const res = await request(app).post('/api/v1/auth/register').send(user);
  cookie = res.headers['set-cookie'][0].split(';')[0];
  userId = res.body.data.user.id;
});

describe('GET /api/v1/auth/me', () => {
  it('returns the current user for a valid session', async () => {
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', cookie);

    expect(res.status).toBe(200);
    expect(res.body.data.user).toEqual({ id: userId, name: 'Ahmed Ali', email: user.email });
  });

  it('returns 401 without a cookie', async () => {
    const res = await request(app).get('/api/v1/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('returns 401 for a malformed token', async () => {
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', 'token=not-a-jwt');

    expect(res.status).toBe(401);
  });

  it('returns 401 for an expired token', async () => {
    const expired = jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: -10 });
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', `token=${expired}`);

    expect(res.status).toBe(401);
  });

  it('returns 401 for a token signed with a different secret', async () => {
    const forged = jwt.sign({ sub: userId }, 'some-other-secret-some-other-secret-1234');
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', `token=${forged}`);

    expect(res.status).toBe(401);
  });

  it('returns 401 when the token subject is not a valid id', async () => {
    const odd = jwt.sign({ sub: 'abc' }, process.env.JWT_SECRET);
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', `token=${odd}`);

    expect(res.status).toBe(401);
  });

  it('returns 401 once the user has been deleted', async () => {
    await User.findByIdAndDelete(userId);
    const res = await request(app).get('/api/v1/auth/me').set('Cookie', cookie);

    expect(res.status).toBe(401);
  });
});

describe('POST /api/v1/auth/logout', () => {
  it('returns 401 without a session', async () => {
    const res = await request(app).post('/api/v1/auth/logout');

    expect(res.status).toBe(401);
  });

  it('returns 204 and clears the cookie', async () => {
    const res = await request(app).post('/api/v1/auth/logout').set('Cookie', cookie);

    expect(res.status).toBe(204);
    expect(res.headers['set-cookie'][0]).toMatch(/^token=;/);
    expect(res.headers['set-cookie'][0]).toMatch(/Expires=Thu, 01 Jan 1970/);
  });

  it('ends the session: /me is rejected after logout', async () => {
    const agent = request.agent(app);
    await agent.post('/api/v1/auth/login').send({ email: user.email, password: user.password });
    expect((await agent.get('/api/v1/auth/me')).status).toBe(200);

    await agent.post('/api/v1/auth/logout').expect(204);

    expect((await agent.get('/api/v1/auth/me')).status).toBe(401);
  });
});
