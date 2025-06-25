import request from 'supertest';
import app from '../src/index'; // ודא שהנתיב תואם למיקום האמיתי של קובץ ה-index שלך

// דוגמת טוקנים (בפועל תייצרי אותם ב-login אמיתי)
const adminToken = 'Bearer <ADMIN_JWT_TOKEN>';
const userToken = 'Bearer <USER_JWT_TOKEN>';

describe('Content API Auth & Permissions', () => {
  it('A regular user cannot add content', async () => {
    const res = await request(app)
      .post('/api/content')
      .set('Authorization', userToken)
      .send({
        title: 'Test',
        description: 'desc',
        category: 'Research Papers',
        type: 'Article',
        status: 'draft',
        authorId: 'user1',
        tags: ['tag1'],
        metadata: {},
      });
    expect(res.status).toBe(403);
    expect(res.body.error).toBe('Access denied');
  });

  it('admin can add content', async () => {
    const res = await request(app)
      .post('/api/content')
      .set('Authorization', adminToken)
      .send({
        title: 'Test',
        description: 'desc',
        category: 'Research Papers',
        type: 'Article',
        status: 'draft',
        authorId: 'admin1',
        tags: ['tag1'],
        metadata: {},
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('A user who is not logged in cannot add content', async () => {
    const res = await request(app)
      .post('/api/content')
      .send({
        title: 'Test',
        description: 'desc',
        category: 'Research Papers',
        type: 'Article',
        status: 'draft',
        authorId: 'user1',
        tags: ['tag1'],
        metadata: {},
      });
    expect(res.status).toBe(401);
  });

  it('Any user can read content', async () => {
    const res = await request(app)
      .get('/api/content');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});