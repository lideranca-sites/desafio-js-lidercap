import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/modules/users/domain/interface/user.interface';
import { UserEntity } from 'src/modules/users/domain/entities/user.entity';

@Injectable()
export class UserRepository implements IUserRepository {
  private readonly users = new Map<number, UserEntity>([
    [1, new UserEntity(1, 'Alice')],
    [2, new UserEntity(2, 'Bob')],
  ]);

  async findById(id: number): Promise<UserEntity | null> {
    return this.users.get(id) || null;
  }
}
