export class CommentResponseDto {
  commentId: number;
  text: string;

  constructor(commentId: number, text: string) {
    this.commentId = commentId;
    this.text = text;
  }
}
