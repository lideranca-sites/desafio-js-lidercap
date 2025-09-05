import { PostEntity } from 'src/modules/posts/domain/entities/post.entity';

export abstract class IPostRepository {
  abstract findByUserId(userId: number): Promise<PostEntity[]>;
}
