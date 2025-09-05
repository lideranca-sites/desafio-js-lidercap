import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { GetUserPostUsecase } from './get-user-post.use-case';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { PostEntity } from 'src/modules/posts/domain/entities/post.entity';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';

describe('GetUserPostUsecase', () => {
  let usecase: GetUserPostUsecase;
  let postRepository: jest.Mocked<IPostRepository>;

  beforeEach(async () => {
    const mockPostRepository = {
      findByUserId: jest.fn(),
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetUserPostUsecase,
        {
          provide: IPostRepository,
          useValue: mockPostRepository,
        },
      ],
    }).compile();

    usecase = module.get<GetUserPostUsecase>(GetUserPostUsecase);
    postRepository = module.get(IPostRepository);
  });

  it('should be defined', () => {
    expect(usecase).toBeDefined();
  });

  describe('execute', () => {
    it('should return posts for a user', async () => {
      const userId = 1;
      const postEntities = [
        new PostEntity(101, 'My first post', 1),
        new PostEntity(102, 'Travel photos', 1),
      ];
      const expectedPosts = [
        new PostResponseDto(101, 'My first post', 1),
        new PostResponseDto(102, 'Travel photos', 1),
      ];

      postRepository.findByUserId.mockResolvedValue(postEntities);

      const result = await usecase.execute(userId);

      expect(result).toEqual(expectedPosts);
      expect(postRepository.findByUserId).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException when no posts found', async () => {
      const userId = 999;
      const postEntities: PostEntity[] = [];

      postRepository.findByUserId.mockResolvedValue(postEntities);

      await expect(usecase.execute(userId)).rejects.toThrow(NotFoundException);
      await expect(usecase.execute(userId)).rejects.toThrow('Post not found');
      expect(postRepository.findByUserId).toHaveBeenCalledWith(userId);
    });

    it('should handle repository errors', async () => {
      const userId = 1;
      const error = new Error('Database connection failed');

      postRepository.findByUserId.mockRejectedValue(error);

      await expect(usecase.execute(userId)).rejects.toThrow(
        'Database connection failed',
      );
      expect(postRepository.findByUserId).toHaveBeenCalledWith(userId);
    });

    it('should map post entities to response DTOs correctly', async () => {
      const userId = 2;
      const postEntities = [
        new PostEntity(201, 'Cooking tips', 2),
        new PostEntity(202, 'Recipe collection', 2),
        new PostEntity(203, 'Kitchen hacks', 2),
      ];

      postRepository.findByUserId.mockResolvedValue(postEntities);

      const result = await usecase.execute(userId);

      expect(result).toHaveLength(3);
      expect(result[0]).toBeInstanceOf(PostResponseDto);
      expect(result[0].postId).toBe(201);
      expect(result[0].title).toBe('Cooking tips');
      expect(result[0].userId).toBe(2);
      expect(result[1].postId).toBe(202);
      expect(result[1].title).toBe('Recipe collection');
      expect(result[2].postId).toBe(203);
      expect(result[2].title).toBe('Kitchen hacks');
    });
  });
});
