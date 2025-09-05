import { Injectable } from '@nestjs/common';
import { ICommentRepository } from 'src/modules/comments/domain/interface/comment.interface';
import { CommentEntity } from 'src/modules/comments/domain/entities/comment.entity';

@Injectable()
export class CommentRepository implements ICommentRepository {
  private readonly comments = new Map<number, CommentEntity[]>([
    [
      101,
      [
        new CommentEntity(1, 'Great post!'),
        new CommentEntity(2, 'Very insightful.'),
      ],
    ],
    [102, [new CommentEntity(3, 'Amazing pictures!')]],
    [201, [new CommentEntity(4, 'Tried your recipe, it was delicious!')]],
  ]);

  async findByPostId(postId: number): Promise<CommentEntity[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const postComments = this.comments.get(postId) || [];

    if (postComments.length > 0) {
      console.log(`Comments for post ${postId} found.`);
    }

    return postComments;
  }

  async findById(commentId: number): Promise<CommentEntity | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    for (const comments of this.comments.values()) {
      const comment = comments.find((c) => c.commentId === commentId);
      if (comment) {
        console.log(`Comment found: ${comment.commentId}`);
        return comment;
      }
    }

    return null;
  }
}
