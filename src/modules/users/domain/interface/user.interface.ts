import { UserEntity } from 'src/modules/users/domain/entities/user.entity';

export abstract class IUserRepository {
  abstract findById(id: number): Promise<UserEntity | null>;
}
