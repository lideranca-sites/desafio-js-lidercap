import { Test, TestingModule } from '@nestjs/testing';
import { CommentService } from './comment.service';
import { GetPostCommentsUsecase } from 'src/modules/comments/application/use-cases/get-post-comment.use-case';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

describe('CommentService', () => {
  let service: CommentService;
  let getPostCommentsUseCase: jest.Mocked<GetPostCommentsUsecase>;

  beforeEach(async () => {
    const mockGetPostCommentsUseCase = {
      execute: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommentService,
        {
          provide: GetPostCommentsUsecase,
          useValue: mockGetPostCommentsUseCase,
        },
      ],
    }).compile();

    service = module.get<CommentService>(CommentService);
    getPostCommentsUseCase = module.get(GetPostCommentsUsecase);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getPostComments', () => {
    it('should return comments for a post', async () => {
      const postId = 101;
      const expectedComments = [
        new CommentResponseDto(1001, 'Great post!'),
        new CommentResponseDto(1002, 'Very interesting!'),
      ];

      getPostCommentsUseCase.execute.mockResolvedValue(expectedComments);

      const result = await service.getPostComments(postId);

      expect(result).toEqual(expectedComments);
      expect(getPostCommentsUseCase.execute).toHaveBeenCalledWith(postId);
    });

    it('should return empty array when no comments found', async () => {
      const postId = 999;
      const expectedComments: CommentResponseDto[] = [];

      getPostCommentsUseCase.execute.mockResolvedValue(expectedComments);

      const result = await service.getPostComments(postId);

      expect(result).toEqual([]);
      expect(getPostCommentsUseCase.execute).toHaveBeenCalledWith(postId);
    });

    it('should handle errors from use case', async () => {
      const postId = 101;
      const error = new Error('Database connection failed');

      getPostCommentsUseCase.execute.mockRejectedValue(error);

      await expect(service.getPostComments(postId)).rejects.toThrow(
        'Database connection failed',
      );
      expect(getPostCommentsUseCase.execute).toHaveBeenCalledWith(postId);
    });
  });
});
