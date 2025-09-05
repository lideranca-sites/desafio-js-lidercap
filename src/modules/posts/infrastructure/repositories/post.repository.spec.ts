import { PostRepository } from './post.repository';
import { PostEntity } from 'src/modules/posts/domain/entities/post.entity';

describe('PostRepository', () => {
  let repository: PostRepository;

  beforeEach(() => {
    repository = new PostRepository();
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findByUserId', () => {
    it('should return posts for user 1', async () => {
      const userId = 1;
      const expectedPosts = [
        new PostEntity(101, 'My first post', 1),
        new PostEntity(102, 'Travel photos', 1),
      ];

      const result = await repository.findByUserId(userId);

      expect(result).toEqual(expectedPosts);
      expect(result).toHaveLength(2);
      expect(result[0].postId).toBe(101);
      expect(result[0].title).toBe('My first post');
      expect(result[0].userId).toBe(1);
      expect(result[1].postId).toBe(102);
      expect(result[1].title).toBe('Travel photos');
      expect(result[1].userId).toBe(1);
    });

    it('should return posts for user 2', async () => {
      const userId = 2;
      const expectedPosts = [new PostEntity(201, 'Cooking tips', 2)];

      const result = await repository.findByUserId(userId);

      expect(result).toEqual(expectedPosts);
      expect(result).toHaveLength(1);
      expect(result[0].postId).toBe(201);
      expect(result[0].title).toBe('Cooking tips');
      expect(result[0].userId).toBe(2);
    });

    it('should return empty array when user has no posts', async () => {
      const userId = 999;

      const result = await repository.findByUserId(userId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('should return empty array for user 3 (no posts)', async () => {
      const userId = 3;

      const result = await repository.findByUserId(userId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('should return PostEntity instances', async () => {
      const userId = 1;

      const result = await repository.findByUserId(userId);

      expect(result[0]).toBeInstanceOf(PostEntity);
      expect(result[1]).toBeInstanceOf(PostEntity);
    });

    it('should handle edge case with userId 0', async () => {
      const userId = 0;

      const result = await repository.findByUserId(userId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('should handle negative userId', async () => {
      const userId = -1;

      const result = await repository.findByUserId(userId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });
  });
});
