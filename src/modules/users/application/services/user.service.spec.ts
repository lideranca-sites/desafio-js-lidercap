import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { GetUserUseCase } from 'src/modules/users/application/use-cases/get-user.use-case';
import { GetUserFullUseCase } from 'src/modules/users/application/use-cases/get-user-full.use-case';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';

describe('UserService', () => {
  let service: UserService;
  let getUserUseCase: jest.Mocked<GetUserUseCase>;
  let getUserFullUseCase: jest.Mocked<GetUserFullUseCase>;

  beforeEach(async () => {
    const mockGetUserUseCase = {
      execute: jest.fn(),
    };

    const mockGetUserFullUseCase = {
      execute: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: GetUserUseCase,
          useValue: mockGetUserUseCase,
        },
        {
          provide: GetUserFullUseCase,
          useValue: mockGetUserFullUseCase,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    getUserUseCase = module.get(GetUserUseCase);
    getUserFullUseCase = module.get(GetUserFullUseCase);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getUser', () => {
    it('should return user data', async () => {
      const userId = 1;
      const expectedUser = new UserResponseDto(1, 'Alice');

      getUserUseCase.execute.mockResolvedValue(expectedUser);

      const result = await service.getUser(userId);

      expect(result).toEqual(expectedUser);
      expect(getUserUseCase.execute).toHaveBeenCalledWith(userId);
    });
  });

  describe('getUserFull', () => {
    it('should return complete user data', async () => {
      const userId = 1;
      const expectedUserFull = new UserFullResponseDto(
        { id: 1, name: 'Alice' },
        [{ postId: 101, title: 'My first post' }],
        [{ commentId: 1001, text: 'Great post!' }],
      );

      getUserFullUseCase.execute.mockResolvedValue(expectedUserFull);

      const result = await service.getUserFull(userId);

      expect(result).toEqual(expectedUserFull);
      expect(getUserFullUseCase.execute).toHaveBeenCalledWith(userId);
    });
  });
});
