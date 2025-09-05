import { Test, TestingModule } from '@nestjs/testing';
import { GetPostCommentsUsecase } from './get-post-comment.use-case';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentEntity } from 'src/modules/comments/domain/entities/comment.entity';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

describe('GetPostCommentsUsecase', () => {
  let usecase: GetPostCommentsUsecase;
  let commentRepository: jest.Mocked<ICommentRepository>;

  beforeEach(async () => {
    const mockCommentRepository = {
      findByPostId: jest.fn(),
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetPostCommentsUsecase,
        {
          provide: ICommentRepository,
          useValue: mockCommentRepository,
        },
      ],
    }).compile();

    usecase = module.get<GetPostCommentsUsecase>(GetPostCommentsUsecase);
    commentRepository = module.get(ICommentRepository);
  });

  it('should be defined', () => {
    expect(usecase).toBeDefined();
  });

  describe('execute', () => {
    it('should return comments for a post', async () => {
      const postId = 101;
      const commentEntities = [
        new CommentEntity(1001, 'Great post!'),
        new CommentEntity(1002, 'Very interesting!'),
      ];
      const expectedComments = [
        new CommentResponseDto(1001, 'Great post!'),
        new CommentResponseDto(1002, 'Very interesting!'),
      ];

      commentRepository.findByPostId.mockResolvedValue(commentEntities);

      const result = await usecase.execute(postId);

      expect(result).toEqual(expectedComments);
      expect(commentRepository.findByPostId).toHaveBeenCalledWith(postId);
    });

    it('should return empty array when no comments found', async () => {
      const postId = 999;
      const commentEntities: CommentEntity[] = [];

      commentRepository.findByPostId.mockResolvedValue(commentEntities);

      const result = await usecase.execute(postId);

      expect(result).toEqual([]);
      expect(commentRepository.findByPostId).toHaveBeenCalledWith(postId);
    });

    it('should handle repository errors', async () => {
      const postId = 101;
      const error = new Error('Database connection failed');

      commentRepository.findByPostId.mockRejectedValue(error);

      await expect(usecase.execute(postId)).rejects.toThrow(
        'Database connection failed',
      );
      expect(commentRepository.findByPostId).toHaveBeenCalledWith(postId);
    });

    it('should map comment entities to response DTOs correctly', async () => {
      const postId = 101;
      const commentEntities = [
        new CommentEntity(1, 'First comment'),
        new CommentEntity(2, 'Second comment'),
        new CommentEntity(3, 'Third comment'),
      ];

      commentRepository.findByPostId.mockResolvedValue(commentEntities);

      const result = await usecase.execute(postId);

      expect(result).toHaveLength(3);
      expect(result[0]).toBeInstanceOf(CommentResponseDto);
      expect(result[0].commentId).toBe(1);
      expect(result[0].text).toBe('First comment');
      expect(result[1].commentId).toBe(2);
      expect(result[1].text).toBe('Second comment');
      expect(result[2].commentId).toBe(3);
      expect(result[2].text).toBe('Third comment');
    });
  });
});
