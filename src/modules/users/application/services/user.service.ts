import { Injectable } from '@nestjs/common';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';
import { GetUserUseCase } from 'src/modules/users/application/use-cases/get-user.use-case';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';
import { GetUserFullUseCase } from 'src/modules/users/application/use-cases/get-user-full.use-case';

@Injectable()
export class UserService {
  constructor(
    private readonly getUserUseCase: GetUserUseCase,
    private readonly getUserFullUseCase: GetUserFullUseCase,
  ) {}

  async getUser(userId: number): Promise<UserResponseDto> {
    return this.getUserUseCase.execute(userId);
  }

  async getUserFull(userId: number): Promise<UserFullResponseDto> {
    return this.getUserFullUseCase.execute(userId);
  }
}
