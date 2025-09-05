import { Module } from '@nestjs/common';
import { UserModule } from './modules/users/user.module';
import { PostModule } from './modules/posts/post.module';
import { CommentModule } from './modules/comments/comment.module';

@Module({
  imports: [UserModule, PostModule, CommentModule],
})
export class AppModule {}
