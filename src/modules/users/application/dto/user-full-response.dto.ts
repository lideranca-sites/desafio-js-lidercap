export class UserFullResponseDto {
  user: {
    name: string;
    id: number;
  };
  posts: {
    postId: number;
    title: string;
  }[];
  commentsOnFirstPost: {
    commentId: number;
    text: string;
  }[];

  constructor(
    user: { name: string; id: number },
    posts: { postId: number; title: string }[],
    commentsOnFirstPost: { commentId: number; text: string }[],
  ) {
    this.user = user;
    this.posts = posts;
    this.commentsOnFirstPost = commentsOnFirstPost;
  }
}
