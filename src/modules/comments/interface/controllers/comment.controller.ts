import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Get(':postId')
  async getComment(
    @Param('postId', ParseIntPipe) postId: number,
  ): Promise<CommentResponseDto[]> {
    return this.commentService.getPostComments(postId);
  }
}
