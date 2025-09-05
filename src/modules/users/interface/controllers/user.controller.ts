import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UserService } from 'src/modules/users/application/services/user.service';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';
import { PostService } from 'src/modules/posts/application/services/post.service';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';
import { UserResponseDto } from 'src/modules/users/application/dto/user-response';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly postService: PostService,
  ) {}

  @Get(':userId/')
  async getUser(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<UserResponseDto> {
    return this.userService.getUser(userId);
  }

  @Get(':userId/posts')
  async getUserPosts(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<PostResponseDto[]> {
    return this.postService.getUserPosts(userId);
  }

  @Get(':userId/full')
  async getUserFull(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<UserFullResponseDto> {
    return this.userService.getUserFull(userId);
  }
}
