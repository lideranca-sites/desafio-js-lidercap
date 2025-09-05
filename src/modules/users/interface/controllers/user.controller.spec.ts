import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from 'src/modules/users/application/services/user.service';
import { PostService } from 'src/modules/posts/application/services/post.service';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';

describe('UserController', () => {
  let controller: UserController;
  let userService: jest.Mocked<UserService>;
  let postService: jest.Mocked<PostService>;

  beforeEach(async () => {
    const mockUserService = {
      getUser: jest.fn(),
      getUserFull: jest.fn(),
    };

    const mockPostService = {
      getUserPosts: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
        {
          provide: PostService,
          useValue: mockPostService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    userService = module.get(UserService);
    postService = module.get(PostService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getUser', () => {
    it('should return user data', async () => {
      const userId = 1;
      const expectedUser = new UserResponseDto(1, 'Alice');

      userService.getUser.mockResolvedValue(expectedUser);

      const result = await controller.getUser(userId);

      expect(result).toEqual(expectedUser);
      expect(userService.getUser).toHaveBeenCalledWith(userId);
    });
  });

  describe('getUserPosts', () => {
    it('should return user posts', async () => {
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

  describe('getUserFull', () => {
    it('should return complete user data with posts and comments', async () => {
      const userId = 1;
      const expectedUserFull = new UserFullResponseDto(
        { id: 1, name: 'Alice' },
        [{ postId: 101, title: 'My first post' }],
        [{ commentId: 1001, text: 'Great post!' }],
      );

      userService.getUserFull.mockResolvedValue(expectedUserFull);

      const result = await controller.getUserFull(userId);

      expect(result).toEqual(expectedUserFull);
      expect(userService.getUserFull).toHaveBeenCalledWith(userId);
    });
  });
});
