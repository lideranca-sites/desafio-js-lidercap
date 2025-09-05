import { Test, TestingModule } from '@nestjs/testing';
import { CommentController } from 'src/modules/comments/interface/controllers/comment.controller';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

describe('CommentController', () => {
  let controller: CommentController;
  let commentService: jest.Mocked<CommentService>;

  beforeEach(async () => {
    const mockCommentService = {
      getPostComments: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommentController],
      providers: [
        {
          provide: CommentService,
          useValue: mockCommentService,
        },
      ],
    }).compile();

    controller = module.get<CommentController>(CommentController);
    commentService = module.get(CommentService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getComment', () => {
    it('should return comments for a post', async () => {
      const postId = 101;
      const expectedComments = [
        new CommentResponseDto(1001, 'Great post!'),
        new CommentResponseDto(1002, 'Very interesting!'),
      ];

      commentService.getPostComments.mockResolvedValue(expectedComments);

      const result = await controller.getComment(postId);

      expect(result).toEqual(expectedComments);
      expect(commentService.getPostComments).toHaveBeenCalledWith(postId);
    });
  });
});
