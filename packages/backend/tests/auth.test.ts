import * as request from 'supertest';

import app from '../src/index';

describe('Auth API', () => {
  it('register - Create a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        password: 'testpass',
        role: 'User'
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('login - Returns a token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'testuser',
        password: 'testpass'
      });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.role).toBe('User');
  });
});