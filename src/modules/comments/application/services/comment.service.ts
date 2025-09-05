import { Injectable } from '@nestjs/common';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';
import { GetPostCommentsUsecase } from 'src/modules/comments/application/use-cases/get-post-comment.use-case';

@Injectable()
export class CommentService {
  constructor(
    private readonly getPostCommentsUseCase: GetPostCommentsUsecase,
  ) {}

  async getPostComments(postId: number): Promise<CommentResponseDto[]> {
    return this.getPostCommentsUseCase.execute(postId);
  }
}
