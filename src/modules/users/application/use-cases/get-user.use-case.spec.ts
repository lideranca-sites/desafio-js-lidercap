import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { GetUserUseCase } from './get-user.use-case';
import { IUserRepository } from 'src/modules/users/domain/interface/user.interface';
import { UserEntity } from 'src/modules/users/domain/entities/user.entity';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';

describe('GetUserUseCase', () => {
  let useCase: GetUserUseCase;
  let userRepository: jest.Mocked<IUserRepository>;

  beforeEach(async () => {
    const mockUserRepository = {
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetUserUseCase,
        {
          provide: IUserRepository,
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    useCase = module.get<GetUserUseCase>(GetUserUseCase);
    userRepository = module.get(IUserRepository);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  describe('execute', () => {
    it('should return user when found', async () => {
      const userId = 1;
      const userEntity = new UserEntity(1, 'Alice');
      const expectedResult = new UserResponseDto(1, 'Alice');

      userRepository.findById.mockResolvedValue(userEntity);

      const result = await useCase.execute(userId);

      expect(result).toEqual(expectedResult);
      expect(userRepository.findById).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFoundException when user not found', async () => {
      const userId = 999;

      userRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(userId)).rejects.toThrow(NotFoundException);
      expect(userRepository.findById).toHaveBeenCalledWith(userId);
    });
  });
});
