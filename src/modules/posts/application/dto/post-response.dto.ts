export class PostResponseDto {
  postId: number;
  title: string;
  userId: number;

  constructor(postId: number, title: string, userId: number) {
    this.postId = postId;
    this.title = title;
    this.userId = userId;
  }
}
