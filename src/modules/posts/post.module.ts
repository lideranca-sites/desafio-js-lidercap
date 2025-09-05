import { Module } from '@nestjs/common';
import { PostController } from './interface/controllers/post.controller';
import { PostService } from './application/services/post.service';
import { GetUserPostUsecase } from './application/use-cases/get-user-post.use-case';
import { IPostRepository } from './domain/interface/post.interface';
import { PostRepository } from './infrastructure/repositories/post.repository';
import { GetPostCommentsUsecase } from 'src/modules/comments/application/use-cases/get-post-comment.use-case';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentRepository } from 'src/modules/comments/infrastructure/repositories/comment.repository';

@Module({
  controllers: [PostController],
  providers: [
    PostService,
    CommentService,
    GetUserPostUsecase,
    GetPostCommentsUsecase,
    {
      provide: IPostRepository,
      useClass: PostRepository,
    },
    {
      provide: ICommentRepository,
      useClass: CommentRepository,
    },
  ],
  exports: [PostService],
})
export class PostModule {}
