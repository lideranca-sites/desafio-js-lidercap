import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'src/modules/users/domain/interface/user.interface';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { UserFullResponseDto } from 'src/modules/users/application/dto/user-full-response.dto';

@Injectable()
export class GetUserFullUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly postRepository: IPostRepository,
    private readonly commentRepository: ICommentRepository,
  ) {}

  async execute(userId: number): Promise<UserFullResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error(`User with id ${userId} not found`);
    }

    const userPosts = await this.postRepository.findByUserId(userId);

    const posts = userPosts.map((post) => ({
      postId: post.postId,
      title: post.title,
    }));

    let commentsOnFirstPost: { commentId: number; text: string }[] = [];
    if (userPosts.length > 0) {
      const firstPost = userPosts[0];
      const comments = await this.commentRepository.findByPostId(
        firstPost.postId,
      );
      commentsOnFirstPost = comments.map((comment) => ({
        commentId: comment.commentId,
        text: comment.text,
      }));
    }

    return new UserFullResponseDto(
      {
        name: user.name,
        id: user.id,
      },
      posts,
      commentsOnFirstPost,
    );
  }
}
