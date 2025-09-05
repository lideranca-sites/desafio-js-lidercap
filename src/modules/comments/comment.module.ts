import { Module } from '@nestjs/common';
import { CommentService } from 'src/modules/comments/application/services/comment.service';
import { CommentController } from 'src/modules/comments/interface/controllers/comment.controller';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentRepository } from 'src/modules/comments/infrastructure/repositories/comment.repository';
import { GetPostCommentsUsecase } from 'src/modules/comments/application/use-cases/get-post-comment.use-case';

@Module({
  providers: [
    CommentService,
    GetPostCommentsUsecase,
    {
      provide: ICommentRepository,
      useClass: CommentRepository,
    },
  ],
  controllers: [CommentController],
  exports: [CommentService],
})
export class CommentModule {}
