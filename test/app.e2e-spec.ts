import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('API Integration Tests (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('Users Endpoints', () => {
    it('/users/1 (GET) - should return user data', () => {
      return request
        .default(app.getHttpServer())
        .get('/users/1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('id', 1);
          expect(res.body).toHaveProperty('name', 'Alice');
        });
    });

    it('/users/1/posts (GET) - should return user posts', () => {
      return request
        .default(app.getHttpServer())
        .get('/users/1/posts')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(res.body[0]).toHaveProperty('postId');
          expect(res.body[0]).toHaveProperty('title');
          expect(res.body[0]).toHaveProperty('userId', 1);
        });
    });

    it('/users/1/full (GET) - should return complete user data', () => {
      return request
        .default(app.getHttpServer())
        .get('/users/1/full')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('user');
          expect(res.body).toHaveProperty('posts');
          expect(res.body).toHaveProperty('commentsOnFirstPost');
          expect(res.body.user).toHaveProperty('id', 1);
          expect(res.body.user).toHaveProperty('name', 'Alice');
        });
    });

    it('/users/999 (GET) - should return 404 for non-existent user', () => {
      return request.default(app.getHttpServer()).get('/users/999').expect(404);
    });
  });

  describe('Posts Endpoints', () => {
    it('/posts/user/1 (GET) - should return posts for user', () => {
      return request
        .default(app.getHttpServer())
        .get('/posts/user/1')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(res.body[0]).toHaveProperty('postId');
          expect(res.body[0]).toHaveProperty('title');
          expect(res.body[0]).toHaveProperty('userId', 1);
        });
    });

    it('/posts/101/comments (GET) - should return comments for post', () => {
      return request
        .default(app.getHttpServer())
        .get('/posts/101/comments')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('Comments Endpoints', () => {
    it('/comments/101 (GET) - should return comments for post', () => {
      return request
        .default(app.getHttpServer())
        .get('/comments/101')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });
});
