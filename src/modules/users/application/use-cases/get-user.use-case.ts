import { Injectable, NotFoundException } from '@nestjs/common';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';
import { IUserRepository } from 'src/modules/users/domain/interface/user.interface';

@Injectable()
export class GetUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(userId: number): Promise<UserResponseDto> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    console.log(`User found: ${user.name}`);
    return new UserResponseDto(user.id, user.name);
  }
}
