import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { Heart, MessageCircle } from "lucide-react";
import type { PostInterface } from "../../interfaces/feed.interface";
import { deletePost, toggleLike, updatePost } from "./apis/feed.api";
import Comments from "../comments/Comments";
import { useAuth } from "../../context/useAuth";
import { formatDateTime, timeAgo } from "../../utils/formatDate";
type FeedItemProps = {
  post: PostInterface;
  onDeleted: () => void;
  onUpdated?: () => void;
  isDetails?: boolean;
};

export default function FeedItem({
  post,
  onDeleted,
  onUpdated,
  isDetails = false,
}: FeedItemProps) {
  const { user } = useAuth();

  const [isDeleting, setIsDeleting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [likedOverride, setLikedOverride] = useState<boolean | null>(null);
  const [countOverride, setCountOverride] = useState<number | null>(null);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount ?? 0);
  const [showComments, setShowComments] = useState(isDetails);

  const [isEditing, setIsEditing] = useState(false);
  const [editBody, setEditBody] = useState(post.body ?? "");
  const [isSaving, setIsSaving] = useState(false);

  const userName = post.user?.name ?? "User";
  const isOwner = Boolean(user?._id) && post.user?._id === user?._id;

  const likedByMe = Boolean(
    user?._id &&
    post.likes?.some((like) =>
      typeof like === "string" ? like === user._id : like._id === user._id,
    ),
  );
  const isLiked = likedOverride ?? likedByMe;

  const baseLikesCount = post.likesCount ?? post.likes?.length ?? 0;
  const likesCount = countOverride ?? baseLikesCount;

  const handleCommentsLoaded = useCallback((count: number) => {
    setCommentsCount((current) => Math.max(current, count));
  }, []);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      await deletePost(post._id);
      toast.success("Post deleted");
      onDeleted();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to delete post");
      } else {
        toast.error("Failed to delete post");
      }
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleLike() {
    const previousLiked = isLiked;
    const previousCount = likesCount;
    const nextLiked = !previousLiked;

    setLikedOverride(nextLiked);
    setCountOverride(Math.max(0, previousCount + (nextLiked ? 1 : -1)));
    setIsLiking(true);

    try {
      await toggleLike(post._id);
    } catch (error) {
      setLikedOverride(previousLiked);
      setCountOverride(previousCount);

      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to update like");
      } else {
        toast.error("Failed to update like");
      }
    } finally {
      setIsLiking(false);
    }
  }

  async function handleSave() {
    if (!editBody.trim()) {
      toast.error("Post text can't be empty");
      return;
    }

    const formData = new FormData();
    formData.append("body", editBody.trim());

    setIsSaving(true);
    try {
      await updatePost(post._id, formData);
      toast.success("Post updated");
      setIsEditing(false);
      onUpdated?.();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to update post");
      } else {
        toast.error("Failed to update post");
      }
    } finally {
      setIsSaving(false);
    }
  }

  function handleCancel() {
    setEditBody(post.body ?? "");
    setIsEditing(false);
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-lg transition hover:border-gray-700 motion-safe:animate-fade-in-up">
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {post.user?.photo ? (
            <img
              src={post.user.photo}
              alt={userName}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold uppercase text-white">
              {userName.charAt(0)}
            </div>
          )}

          <div>
            <h3 className="font-semibold text-white">{userName}</h3>
            {post.createdAt && (
              <p
                className="text-xs text-gray-400"
                title={formatDateTime(post.createdAt)}
              >
                {timeAgo(post.createdAt)} · {formatDateTime(post.createdAt)}
              </p>
            )}
          </div>
        </div>

        {isOwner && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsEditing(true)}
              disabled={isEditing}
              className="rounded-lg px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/10 disabled:opacity-60"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="rounded-lg px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </header>

      {isEditing ? (
        <div className="space-y-3 px-4 pb-4">
          <textarea
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            rows={3}
            className="w-full resize-none rounded-xl bg-gray-800 p-3 text-white outline-none focus:ring-2 focus:ring-blue-600"
          />

          <div className="flex justify-end gap-2">
            <button
              onClick={handleCancel}
              disabled={isSaving}
              className="rounded-lg bg-gray-800 px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      ) : (
        post.body && <p className="px-4 pb-4 text-gray-200">{post.body}</p>
      )}

      {post.image && (
        <img src={post.image} alt="post" className="w-full object-cover" />
      )}

      <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full transition ${
              likesCount > 0 ? "bg-red-500" : "bg-gray-700"
            }`}
          >
            <Heart
              size={12}
              className={likesCount > 0 ? "text-white" : "text-gray-400"}
              fill={likesCount > 0 ? "currentColor" : "none"}
            />
          </span>
          <span>
            {likesCount} {likesCount === 1 ? "like" : "likes"}
          </span>
        </div>

        <button
          onClick={() => setShowComments((open) => !open)}
          className="hover:text-white hover:underline"
        >
          {commentsCount} {commentsCount === 1 ? "comment" : "comments"}
        </button>
      </div>

      <div className="flex items-center border-t border-gray-800 p-1">
        <button
          onClick={handleLike}
          disabled={isLiking}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition hover:bg-gray-800 active:scale-95 disabled:opacity-60 ${
            isLiked ? "font-bold text-red-500" : "text-gray-300"
          }`}
        >
          <Heart
            size={20}
            fill={isLiked ? "currentColor" : "none"}
            className={isLiked ? "motion-safe:animate-heart-pop" : ""}
          />
          <span>{isLiked ? "Liked" : "Like"}</span>
        </button>

        {!isDetails && (
          <button
            onClick={() => setShowComments((open) => !open)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition hover:bg-gray-800 ${
              showComments ? "text-blue-400" : "text-gray-300"
            }`}
          >
            <MessageCircle size={20} />
            <span>Comment</span>
          </button>
        )}

        {!isDetails && (
          <Link
            to={`/posts/${post._id}`}
            className="flex flex-1 items-center justify-center rounded-lg py-2 text-sm font-medium text-gray-300 transition hover:bg-gray-800"
          >
            Open post
          </Link>
        )}
      </div>

      {showComments && (
        <div className="border-t border-gray-800 p-4">
          <Comments
            postId={post._id}
            onLoaded={handleCommentsLoaded}
            onAdded={() => setCommentsCount((count) => count + 1)}
            onRemoved={() =>
              setCommentsCount((count) => Math.max(0, count - 1))
            }
          />
        </div>
      )}
    </article>
  );
}
