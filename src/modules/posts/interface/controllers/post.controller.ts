import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PostService } from 'src/modules/posts/application/services/post.service';
import { PostResponseDto } from 'src/modules/posts/application/dto/post-response.dto';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { CommentResponseDto } from 'src/modules/comments/application/dto/comment-response.dto';

@Controller('posts')
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly commentService: CommentService,
  ) {}

  @Get('user/:userId')
  async getUserPosts(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<PostResponseDto[]> {
    return this.postService.getUserPosts(userId);
  }

  @Get(':postId/comments')
  async getPostComments(
    @Param('postId', ParseIntPipe) postId: number,
  ): Promise<CommentResponseDto[]> {
    return this.commentService.getPostComments(postId);
  }
}
