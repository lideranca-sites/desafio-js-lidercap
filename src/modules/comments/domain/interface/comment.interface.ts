import { CommentEntity } from 'src/modules/comments/domain/entities/comment.entity';

export abstract class ICommentRepository {
  abstract findByPostId(postId: number): Promise<CommentEntity[]>;
  abstract findById(commentId: number): Promise<CommentEntity | null>;
}
