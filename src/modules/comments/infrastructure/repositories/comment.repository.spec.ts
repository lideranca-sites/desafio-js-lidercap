import { CommentRepository } from './comment.repository';
import { CommentEntity } from 'src/modules/comments/domain/entities/comment.entity';

describe('CommentRepository', () => {
  let repository: CommentRepository;

  beforeEach(() => {
    repository = new CommentRepository();
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findByPostId', () => {
    it('should return comments for post 101', async () => {
      const postId = 101;
      const expectedComments = [
        new CommentEntity(1, 'Great post!'),
        new CommentEntity(2, 'Very insightful.'),
      ];

      const result = await repository.findByPostId(postId);

      expect(result).toEqual(expectedComments);
      expect(result).toHaveLength(2);
      expect(result[0].commentId).toBe(1);
      expect(result[0].text).toBe('Great post!');
      expect(result[1].commentId).toBe(2);
      expect(result[1].text).toBe('Very insightful.');
    });

    it('should return comments for post 102', async () => {
      const postId = 102;
      const expectedComments = [new CommentEntity(3, 'Amazing pictures!')];

      const result = await repository.findByPostId(postId);

      expect(result).toEqual(expectedComments);
      expect(result).toHaveLength(1);
      expect(result[0].commentId).toBe(3);
      expect(result[0].text).toBe('Amazing pictures!');
    });

    it('should return comments for post 201', async () => {
      const postId = 201;
      const expectedComments = [
        new CommentEntity(4, 'Tried your recipe, it was delicious!'),
      ];

      const result = await repository.findByPostId(postId);

      expect(result).toEqual(expectedComments);
      expect(result).toHaveLength(1);
      expect(result[0].commentId).toBe(4);
      expect(result[0].text).toBe('Tried your recipe, it was delicious!');
    });

    it('should return empty array when post has no comments', async () => {
      const postId = 999;

      const result = await repository.findByPostId(postId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('should return CommentEntity instances', async () => {
      const postId = 101;

      const result = await repository.findByPostId(postId);

      expect(result[0]).toBeInstanceOf(CommentEntity);
      expect(result[1]).toBeInstanceOf(CommentEntity);
    });
  });

  describe('findById', () => {
    it('should return comment when found', async () => {
      const commentId = 1;
      const expectedComment = new CommentEntity(1, 'Great post!');

      const result = await repository.findById(commentId);

      expect(result).toEqual(expectedComment);
      expect(result?.commentId).toBe(1);
      expect(result?.text).toBe('Great post!');
    });

    it('should return comment with id 2', async () => {
      const commentId = 2;
      const expectedComment = new CommentEntity(2, 'Very insightful.');

      const result = await repository.findById(commentId);

      expect(result).toEqual(expectedComment);
      expect(result?.commentId).toBe(2);
      expect(result?.text).toBe('Very insightful.');
    });

    it('should return comment with id 3', async () => {
      const commentId = 3;
      const expectedComment = new CommentEntity(3, 'Amazing pictures!');

      const result = await repository.findById(commentId);

      expect(result).toEqual(expectedComment);
      expect(result?.commentId).toBe(3);
      expect(result?.text).toBe('Amazing pictures!');
    });

    it('should return comment with id 4', async () => {
      const commentId = 4;
      const expectedComment = new CommentEntity(
        4,
        'Tried your recipe, it was delicious!',
      );

      const result = await repository.findById(commentId);

      expect(result).toEqual(expectedComment);
      expect(result?.commentId).toBe(4);
      expect(result?.text).toBe('Tried your recipe, it was delicious!');
    });

    it('should return null when comment not found', async () => {
      const commentId = 999;

      const result = await repository.findById(commentId);

      expect(result).toBeNull();
    });

    it('should return null for comment id 0', async () => {
      const commentId = 0;

      const result = await repository.findById(commentId);

      expect(result).toBeNull();
    });

    it('should return null for negative comment id', async () => {
      const commentId = -1;

      const result = await repository.findById(commentId);

      expect(result).toBeNull();
    });
  });
});
