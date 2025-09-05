import { Test, TestingModule } from '@nestjs/testing';
import { GetUserFullUseCase } from './get-user-full.use-case';
import { IUserRepository } from 'src/modules/users/domain/interface/user.interface';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { UserEntity } from 'src/modules/users/domain/entities/user.entity';
import { PostEntity } from 'src/modules/posts/domain/entities/post.entity';
import { CommentEntity } from 'src/modules/comments/domain/entities/comment.entity';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';

describe('GetUserFullUseCase', () => {
  let usecase: GetUserFullUseCase;
  let userRepository: jest.Mocked<IUserRepository>;
  let postRepository: jest.Mocked<IPostRepository>;
  let commentRepository: jest.Mocked<ICommentRepository>;

  beforeEach(async () => {
    const mockUserRepository = {
      findById: jest.fn(),
    };

    const mockPostRepository = {
      findByUserId: jest.fn(),
      findById: jest.fn(),
    };

    const mockCommentRepository = {
      findByPostId: jest.fn(),
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetUserFullUseCase,
        {
          provide: IUserRepository,
          useValue: mockUserRepository,
        },
        {
          provide: IPostRepository,
          useValue: mockPostRepository,
        },
        {
          provide: ICommentRepository,
          useValue: mockCommentRepository,
        },
      ],
    }).compile();

    usecase = module.get<GetUserFullUseCase>(GetUserFullUseCase);
    userRepository = module.get(IUserRepository);
    postRepository = module.get(IPostRepository);
    commentRepository = module.get(ICommentRepository);
  });

  it('should be defined', () => {
    expect(usecase).toBeDefined();
  });

  describe('execute', () => {
    it('should return full user data with posts and comments', async () => {
      const userId = 1;
      const userEntity = new UserEntity(1, 'Alice');
      const postEntities = [
        new PostEntity(101, 'My first post', 1),
        new PostEntity(102, 'Travel photos', 1),
      ];
      const commentEntities = [
        new CommentEntity(1001, 'Great post!'),
        new CommentEntity(1002, 'Very interesting!'),
      ];

      userRepository.findById.mockResolvedValue(userEntity);
      postRepository.findByUserId.mockResolvedValue(postEntities);
      commentRepository.findByPostId.mockResolvedValue(commentEntities);

      const result = await usecase.execute(userId);

      expect(result).toBeInstanceOf(UserFullResponseDto);
      expect(result.user.id).toBe(1);
      expect(result.user.name).toBe('Alice');
      expect(result.posts).toHaveLength(2);
      expect(result.posts[0].postId).toBe(101);
      expect(result.posts[0].title).toBe('My first post');
      expect(result.commentsOnFirstPost).toHaveLength(2);
      expect(result.commentsOnFirstPost[0].commentId).toBe(1001);
      expect(result.commentsOnFirstPost[0].text).toBe('Great post!');

      expect(userRepository.findById).toHaveBeenCalledWith(userId);
      expect(postRepository.findByUserId).toHaveBeenCalledWith(userId);
      expect(commentRepository.findByPostId).toHaveBeenCalledWith(101);
    });

    it('should throw error when user not found', async () => {
      const userId = 999;

      userRepository.findById.mockResolvedValue(null);

      await expect(usecase.execute(userId)).rejects.toThrow(
        'User with id 999 not found',
      );
      expect(userRepository.findById).toHaveBeenCalledWith(userId);
      expect(postRepository.findByUserId).not.toHaveBeenCalled();
      expect(commentRepository.findByPostId).not.toHaveBeenCalled();
    });

    it('should return user with empty posts and comments when user has no posts', async () => {
      const userId = 1;
      const userEntity = new UserEntity(1, 'Alice');
      const postEntities: PostEntity[] = [];

      userRepository.findById.mockResolvedValue(userEntity);
      postRepository.findByUserId.mockResolvedValue(postEntities);

      const result = await usecase.execute(userId);

      expect(result.user.id).toBe(1);
      expect(result.user.name).toBe('Alice');
      expect(result.posts).toHaveLength(0);
      expect(result.commentsOnFirstPost).toHaveLength(0);

      expect(userRepository.findById).toHaveBeenCalledWith(userId);
      expect(postRepository.findByUserId).toHaveBeenCalledWith(userId);
      expect(commentRepository.findByPostId).not.toHaveBeenCalled();
    });

    it('should return user with posts but no comments when first post has no comments', async () => {
      const userId = 1;
      const userEntity = new UserEntity(1, 'Alice');
      const postEntities = [new PostEntity(101, 'My first post', 1)];
      const commentEntities: CommentEntity[] = [];

      userRepository.findById.mockResolvedValue(userEntity);
      postRepository.findByUserId.mockResolvedValue(postEntities);
      commentRepository.findByPostId.mockResolvedValue(commentEntities);

      const result = await usecase.execute(userId);

      expect(result.user.id).toBe(1);
      expect(result.posts).toHaveLength(1);
      expect(result.commentsOnFirstPost).toHaveLength(0);

      expect(commentRepository.findByPostId).toHaveBeenCalledWith(101);
    });

    it('should handle repository errors', async () => {
      const userId = 1;
      const error = new Error('Database connection failed');

      userRepository.findById.mockRejectedValue(error);

      await expect(usecase.execute(userId)).rejects.toThrow(
        'Database connection failed',
      );
      expect(userRepository.findById).toHaveBeenCalledWith(userId);
    });
  });
});
