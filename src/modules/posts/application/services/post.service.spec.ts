import { Test, TestingModule } from '@nestjs/testing';
import { PostService } from './post.service';
import { GetUserPostUsecase } from 'src/modules/posts/application/use-cases/get-user-post.use-case';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';

describe('PostService', () => {
  let service: PostService;
  let getUserPostUsecase: jest.Mocked<GetUserPostUsecase>;

  beforeEach(async () => {
    const mockGetUserPostUsecase = {
      execute: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostService,
        {
          provide: GetUserPostUsecase,
          useValue: mockGetUserPostUsecase,
        },
      ],
    }).compile();

    service = module.get<PostService>(PostService);
    getUserPostUsecase = module.get(GetUserPostUsecase);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getUserPosts', () => {
    it('should return posts for a user', async () => {
      const userId = 1;
      const expectedPosts = [
        new PostResponseDto(101, 'My first post', 1),
        new PostResponseDto(102, 'Travel photos', 1),
      ];

      getUserPostUsecase.execute.mockResolvedValue(expectedPosts);

      const result = await service.getUserPosts(userId);

      expect(result).toEqual(expectedPosts);
      expect(getUserPostUsecase.execute).toHaveBeenCalledWith(userId);
    });

    it('should return empty array when user has no posts', async () => {
      const userId = 999;
      const expectedPosts: PostResponseDto[] = [];

      getUserPostUsecase.execute.mockResolvedValue(expectedPosts);

      const result = await service.getUserPosts(userId);

      expect(result).toEqual([]);
      expect(getUserPostUsecase.execute).toHaveBeenCalledWith(userId);
    });

    it('should handle errors from use case', async () => {
      const userId = 1;
      const error = new Error('Database connection failed');

      getUserPostUsecase.execute.mockRejectedValue(error);

      await expect(service.getUserPosts(userId)).rejects.toThrow(
        'Database connection failed',
      );
      expect(getUserPostUsecase.execute).toHaveBeenCalledWith(userId);
    });

    it('should handle different user IDs correctly', async () => {
      const userId1 = 1;
      const userId2 = 2;
      const user1Posts = [new PostResponseDto(101, 'User 1 post', 1)];
      const user2Posts = [new PostResponseDto(201, 'User 2 post', 2)];

      getUserPostUsecase.execute
        .mockResolvedValueOnce(user1Posts)
        .mockResolvedValueOnce(user2Posts);

      const result1 = await service.getUserPosts(userId1);
      const result2 = await service.getUserPosts(userId2);

      expect(result1).toEqual(user1Posts);
      expect(result2).toEqual(user2Posts);
      expect(getUserPostUsecase.execute).toHaveBeenCalledWith(userId1);
      expect(getUserPostUsecase.execute).toHaveBeenCalledWith(userId2);
      expect(getUserPostUsecase.execute).toHaveBeenCalledTimes(2);
    });
  });
});
