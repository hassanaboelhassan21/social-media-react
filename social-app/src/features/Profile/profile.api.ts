import { api } from "../../survices/api";
import type { FeedRes,ProfileRes } from "../../interfaces/feed.interface";

export async function getProfile(): Promise<ProfileRes> {
  const { data } = await api.get("/users/profile-data");
  return data;
}

export async function changePassword(values: {
  password: string;
  newPassword: string;
}) {
  const { data } = await api.patch("/users/change-password", values);
  return data;
}

export async function uploadPhoto(formData: FormData) {
  const { data } = await api.put("/users/upload-photo", formData);
  return data;
}
export async function getUserPosts(userId: string): Promise<FeedRes> {
  const { data } = await api.get(`/users/${userId}/posts`);
  return data;
}