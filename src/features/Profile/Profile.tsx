import { useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import type {
  PostInterface,
  ProfileUser,
} from "../../interfaces/feed.interface";
import {
  changePassword,
  getProfile,
  getUserPosts,
  uploadPhoto,
} from "./profile.api";
import FeedItem from "../Feed/FeedItem";

export default function Profile() {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const [posts, setPosts] = useState<PostInterface[]>([]);
  const [isPostsLoading, setIsPostsLoading] = useState(true);
  const [postsRefreshKey, setPostsRefreshKey] = useState(0);

  const [isUploading, setIsUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChanging, setIsChanging] = useState(false);

  const userId = user?._id;

  useEffect(() => {
    async function loadProfile() {
      try {
        const payload = await getProfile();
        setUser(payload?.data?.user);
      } catch (error) {
        if (isAxiosError(error)) {
          toast.error(
            error.response?.data?.message || "Failed to load profile",
          );
        } else {
          toast.error("Failed to load profile");
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [refreshKey]);

  useEffect(() => {
    if (!userId) return;

    async function loadPosts(id: string) {
      try {
        const payload = await getUserPosts(id);
        setPosts(payload?.data?.posts ?? []);
      } catch (error) {
        if (isAxiosError(error)) {
          toast.error(error.response?.data?.message || "Failed to load posts");
        } else {
          toast.error("Failed to load posts");
        }
      } finally {
        setIsPostsLoading(false);
      }
    }

    loadPosts(userId);
  }, [userId, postsRefreshKey]);

  function refreshPosts() {
    setPostsRefreshKey((key) => key + 1);
  }

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    setIsUploading(true);
    try {
      await uploadPhoto(formData);
      toast.success("Photo updated");
      setRefreshKey((key) => key + 1);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to upload photo");
      } else {
        toast.error("Failed to upload photo");
      }
    } finally {
      setIsUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();

    if (!password || !newPassword || !confirmPassword) {
      toast.error("Fill all password fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsChanging(true);
    try {
      await changePassword({ password, newPassword });
      toast.success("Password changed");
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to change password",
        );
      } else {
        toast.error("Failed to change password");
      }
    } finally {
      setIsChanging(false);
    }
  }

  if (isLoading) {
    return <p className="py-10 text-center text-gray-400">Loading...</p>;
  }

  const userName = user?.name ?? "User";

  const inputClass =
    "w-full rounded-xl bg-gray-800 px-4 py-2.5 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-600";

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 py-6">
      <section className="flex flex-col items-center gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg sm:flex-row">
        {user?.photo ? (
          <img
            src={user.photo}
            alt={userName}
            className="h-24 w-24 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold uppercase text-white">
            {userName.charAt(0)}
          </div>
        )}

        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-white">{userName}</h1>
          {user?.email && <p className="text-gray-400">{user.email}</p>}

          <label className="mt-3 inline-block cursor-pointer rounded-lg bg-gray-800 px-4 py-2 text-sm text-gray-200 transition hover:bg-gray-700">
            {isUploading ? "Uploading..." : "Change photo"}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Change password
        </h2>

        <form onSubmit={handleChangePassword} className="space-y-3">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Current password"
            className={inputClass}
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className={inputClass}
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className={inputClass}
          />

          <button
            type="submit"
            disabled={isChanging}
            className="w-full rounded-xl bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
          >
            {isChanging ? "Changing..." : "Change password"}
          </button>
        </form>
      </section>

      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-white">
          My posts ({posts.length})
        </h2>

        {isPostsLoading ? (
          <p className="py-6 text-center text-gray-400">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="rounded-2xl border border-gray-800 bg-gray-900 py-8 text-center text-gray-500">
            You haven't posted anything yet
          </p>
        ) : (
          posts.map((post) => (
            <FeedItem
              key={post._id}
              post={post}
              onDeleted={refreshPosts}
              onUpdated={refreshPosts}
            />
          ))
        )}
      </section>
    </div>
  );
}
