import { Injectable, NotFoundException } from '@nestjs/common';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';

@Injectable()
export class GetUserPostUsecase {
  constructor(private readonly postRepository: IPostRepository) {}
  async execute(userId: number): Promise<PostResponseDto[]> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const posts = await this.postRepository.findByUserId(userId);

    if (!posts.length) {
      throw new NotFoundException('Post not found');
    }

    console.log(`Posts for user ${userId} found.`);

    return posts.map(
      (post) => new PostResponseDto(post.postId, post.title, post.userId),
    );
  }
}
