import request from 'supertest';
import app from '../src/app.js';

let counter = 0;

export async function registerAgent() {
  const agent = request.agent(app);
  const res = await agent.post(`/api/v1/auth/register`).send({
    name: 'Test User',
    email: `user${++counter}@example.com`,
    password: 'Secret123',
  });
  return { agent, user: res.body.data.user };
}
