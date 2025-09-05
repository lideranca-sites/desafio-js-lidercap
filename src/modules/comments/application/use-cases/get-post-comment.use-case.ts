import { Injectable } from '@nestjs/common';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

@Injectable()
export class GetPostCommentsUsecase {
  constructor(private readonly commentRepository: ICommentRepository) {}

  async execute(postId: number): Promise<CommentResponseDto[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const comments = await this.commentRepository.findByPostId(postId);

    console.log(
      `Comments for post ${postId} found: ${comments.length} comments`,
    );

    return comments.map(
      (comment) => new CommentResponseDto(comment.commentId, comment.text),
    );
  }
}
