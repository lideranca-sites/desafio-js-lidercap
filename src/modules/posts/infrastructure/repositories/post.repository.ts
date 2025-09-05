import { Injectable } from '@nestjs/common';
import { IPostRepository } from 'src/modules/posts/domain/interface/post.interface';
import { PostEntity } from 'src/modules/posts/domain/entities/post.entity';

@Injectable()
export class PostRepository implements IPostRepository {
  private readonly posts = new Map<number, PostEntity[]>([
    [
      1,
      [
        new PostEntity(101, 'My first post', 1),
        new PostEntity(102, 'Travel photos', 1),
      ],
    ],
    [2, [new PostEntity(201, 'Cooking tips', 2)]],
  ]);

  async findByUserId(userId: number): Promise<PostEntity[]> {
    return this.posts.get(userId) || [];
  }
}
