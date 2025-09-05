import { Test, TestingModule } from '@nestjs/testing';
import { PostController } from './post.controller';
import { PostService } from 'src/modules/posts/application/services/post.service';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

describe('PostController', () => {
  let controller: PostController;
  let postService: jest.Mocked<PostService>;
  let commentService: jest.Mocked<CommentService>;

  beforeEach(async () => {
    const mockPostService = {
      getUserPosts: jest.fn(),
    };

    const mockCommentService = {
      getPostComments: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostController],
      providers: [
        {
          provide: PostService,
          useValue: mockPostService,
        },
        {
          provide: CommentService,
          useValue: mockCommentService,
        },
      ],
    }).compile();

    controller = module.get<PostController>(PostController);
    postService = module.get(PostService);
    commentService = module.get(CommentService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getUserPosts', () => {
    it('should return posts for a user', async () => {
      const userId = 1;
      const expectedPosts = [
        new PostResponseDto(101, 'My first post', 1),
        new PostResponseDto(102, 'Travel photos', 1),
      ];

      postService.getUserPosts.mockResolvedValue(expectedPosts);

      const result = await controller.getUserPosts(userId);

      expect(result).toEqual(expectedPosts);
      expect(postService.getUserPosts).toHaveBeenCalledWith(userId);
    });
  });

  describe('getPostComments', () => {
    it('should return comments for a post', async () => {
      const postId = 101;
      const expectedComments = [
        new CommentResponseDto(1001, 'Great post!'),
        new CommentResponseDto(1002, 'Very interesting!'),
      ];

      commentService.getPostComments.mockResolvedValue(expectedComments);

      const result = await controller.getPostComments(postId);

      expect(result).toEqual(expectedComments);
      expect(commentService.getPostComments).toHaveBeenCalledWith(postId);
    });
  });
});
