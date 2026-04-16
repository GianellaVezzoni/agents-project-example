import request from 'supertest';
import app from '../src/app';

describe('GET /users', () => {
  describe('Happy path', () => {
    it('should return 200 status code', async () => {
      const response = await request(app).get('/users');
      expect(response.status).toBe(200);
    });

    it('should return an array of users', async () => {
      const response = await request(app).get('/users');
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should return users with correct structure (id, name, email)', async () => {
      const response = await request(app).get('/users');
      const users = response.body;

      users.forEach((user: { id: number; name: string; email: string }) => {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(typeof user.id).toBe('number');
        expect(typeof user.name).toBe('string');
        expect(typeof user.email).toBe('string');
      });
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/users');
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });

  describe('Edge cases', () => {
    it('should handle requests with query parameters gracefully', async () => {
      const response = await request(app).get('/users?page=1&limit=10');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should return consistent data on multiple requests', async () => {
      const response1 = await request(app).get('/users');
      const response2 = await request(app).get('/users');
      expect(response1.body).toEqual(response2.body);
    });
  });
});

describe('GET / (health check)', () => {
  it('should return 200 with hello message', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hello World!' });
  });
});
