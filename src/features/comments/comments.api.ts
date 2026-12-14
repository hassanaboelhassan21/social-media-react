import { api } from "../../survices/api";
import type { CommentsRes } from "../../interfaces/feed.interface";

export async function getComments(postId: string): Promise<CommentsRes> {
  const { data } = await api.get(`/posts/${postId}/comments?page=1&limit=10`);
  return data;
}

export async function createComment(postId: string, content: string) {
  const { data } = await api.post(`/posts/${postId}/comments`, { content });
  return data;
}

export async function deleteComment(postId: string, commentId: string) {
  const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return data;
}
export async function updateComment(
  postId: string,
  commentId: string,
  content: string
) {
  const { data } = await api.put(`/posts/${postId}/comments/${commentId}`, {
    content,
  });
  return data;
}