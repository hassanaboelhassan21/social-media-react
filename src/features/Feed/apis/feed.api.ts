import { api } from "../../../survices/api";
import type { FeedRes, PostRes } from "../../../interfaces/feed.interface";

export async function getFeed(): Promise<FeedRes> {
  const { data } = await api.get("/posts");
  return data;
}
export async function createPost(formData: FormData) {
  const { data } = await api.post("/posts", formData);
  return data;
}
export async function deletePost(postId: string) {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
}
export async function toggleLike(postId: string) {
  const { data } = await api.put(`/posts/${postId}/like`);
  return data;
}

export async function getPost(postId: string): Promise<PostRes> {
  const { data } = await api.get(`/posts/${postId}`);
  return data;
}
export async function updatePost(postId: string, formData: FormData) {
  const { data } = await api.put(`/posts/${postId}`, formData);
  return data;
}