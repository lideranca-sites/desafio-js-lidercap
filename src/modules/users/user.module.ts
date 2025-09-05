import { Module } from '@nestjs/common';
import { UserController } from './interface/controllers/user.controller';
import { GetUserUseCase } from './application/use-cases/get-user.use-case';
import { UserService } from './application/services/user.service';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { IUserRepository } from './domain/interface/user.interface';
import { GetUserFullUseCase } from './application/use-cases/get-user-full.use-case';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { PostRepository } from 'src/modules/posts/infrastructure/repositories/post.repository';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentRepository } from 'src/modules/comments/infrastructure/repositories/comment.repository';
import { PostService } from 'src/modules/posts/application/services/post.service';
import { GetUserPostUsecase } from 'src/modules/posts/application/use-cases/get-user-post.use-case';

@Module({
  controllers: [UserController],
  providers: [
    GetUserUseCase,
    GetUserFullUseCase,
    GetUserPostUsecase,
    UserService,
    PostService,
    {
      provide: IUserRepository,
      useClass: UserRepository,
    },
    {
      provide: IPostRepository,
      useClass: PostRepository,
    },
    {
      provide: ICommentRepository,
      useClass: CommentRepository,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
