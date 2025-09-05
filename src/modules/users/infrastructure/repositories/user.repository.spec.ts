import { UserRepository } from './user.repository';
import { UserEntity } from 'src/modules/users/domain/entities/user.entity';

describe('UserRepository', () => {
  let repository: UserRepository;

  beforeEach(() => {
    repository = new UserRepository();
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('findById', () => {
    it('should return user when found', async () => {
      const userId = 1;
      const expectedUser = new UserEntity(1, 'Alice');

      const result = await repository.findById(userId);

      expect(result).toEqual(expectedUser);
    });

    it('should return null when user not found', async () => {
      const userId = 999;

      const result = await repository.findById(userId);

      expect(result).toBeNull();
    });
  });
});
