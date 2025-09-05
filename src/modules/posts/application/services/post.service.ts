import { Injectable } from '@nestjs/common';
import { GetUserPostUsecase } from 'src/modules/posts/application/use-cases/get-user-post.use-case';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';

@Injectable()
export class PostService {
  constructor(private readonly getUserPostUsecase: GetUserPostUsecase) {}

  async getUserPosts(userId: number): Promise<PostResponseDto[]> {
    return this.getUserPostUsecase.execute(userId);
  }
}
