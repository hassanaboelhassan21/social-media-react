import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import type { CommentInterface } from "../../interfaces/feed.interface";
import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from "./comments.api";
import { useAuth } from "../../context/useAuth";
import { timeAgo } from "../../utils/formatDate";

type CommentsProps = {
  postId: string;
  onLoaded?: (count: number) => void;
  onAdded?: () => void;
  onRemoved?: () => void;
};

export default function Comments({
  postId,
  onLoaded,
  onAdded,
  onRemoved,
}: CommentsProps) {
  const { user } = useAuth();

  const [comments, setComments] = useState<CommentInterface[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  useEffect(() => {
    async function loadComments() {
      try {
        const payload = await getComments(postId);
        const list = payload?.data?.comments ?? [];
        setComments(list);
        onLoaded?.(list.length);
      } catch (error) {
        if (isAxiosError(error)) {
          toast.error(
            error.response?.data?.message || "Failed to load comments",
          );
        } else {
          toast.error("Failed to load comments");
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadComments();
  }, [postId, refreshKey, onLoaded]);

  function refreshComments() {
    setRefreshKey((key) => key + 1);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!content.trim()) {
      toast.error("Write a comment first");
      return;
    }

    setIsSending(true);
    try {
      await createComment(postId, content.trim());
      setContent("");
      onAdded?.();
      refreshComments();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to add comment");
      } else {
        toast.error("Failed to add comment");
      }
    } finally {
      setIsSending(false);
    }
  }

  async function handleDelete(commentId: string) {
    const confirmed = window.confirm("Delete this comment?");
    if (!confirmed) return;

    setDeletingId(commentId);
    try {
      await deleteComment(postId, commentId);
      toast.success("Comment deleted");
      onRemoved?.();
      refreshComments();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to delete comment",
        );
      } else {
        toast.error("Failed to delete comment");
      }
    } finally {
      setDeletingId(null);
    }
  }

  function startEdit(comment: CommentInterface) {
    setEditingId(comment._id);
    setEditContent(comment.content);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditContent("");
  }

  async function handleSaveEdit(commentId: string) {
    if (!editContent.trim()) {
      toast.error("Comment can't be empty");
      return;
    }

    setIsSavingEdit(true);
    try {
      await updateComment(postId, commentId, editContent.trim());
      toast.success("Comment updated");
      cancelEdit();
      refreshComments();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to update comment",
        );
      } else {
        toast.error("Failed to update comment");
      }
    } finally {
      setIsSavingEdit(false);
    }
  }

  return (
    <section className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          className="w-full rounded-xl bg-gray-800 px-4 py-2 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-600"
        />
        <button
          type="submit"
          disabled={isSending}
          className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          {isSending ? "..." : "Send"}
        </button>
      </form>

      {isLoading ? (
        <p className="text-center text-gray-400">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-center text-gray-500">No comments yet</p>
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => {
            const name = comment.commentCreator?.name ?? "User";
            const isEditingThis = editingId === comment._id;
            const isOwner =
              Boolean(user?._id) && comment.commentCreator?._id === user?._id;

            return (
              <li
                key={comment._id}
                className="flex items-start justify-between gap-3 rounded-xl bg-gray-800 p-3"
              >
                <div className="flex flex-1 items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold uppercase text-white">
                    {name.charAt(0)}
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">
                      {name}
                      {comment.createdAt && (
                        <span className="ml-2 text-xs font-normal text-gray-400">
                          {timeAgo(comment.createdAt)}
                        </span>
                      )}
                    </p>

                    {isEditingThis ? (
                      <div className="mt-1 space-y-2">
                        <input
                          type="text"
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="w-full rounded-lg bg-gray-700 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveEdit(comment._id)}
                            disabled={isSavingEdit}
                            className="rounded-lg bg-blue-600 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
                          >
                            {isSavingEdit ? "Saving..." : "Save"}
                          </button>

                          <button
                            onClick={cancelEdit}
                            disabled={isSavingEdit}
                            className="rounded-lg bg-gray-700 px-3 py-1 text-sm text-gray-200 hover:bg-gray-600 disabled:opacity-60"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-200">{comment.content}</p>
                    )}
                  </div>
                </div>

                {isOwner && !isEditingThis && (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => startEdit(comment)}
                      className="text-sm text-blue-400 hover:text-blue-300"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(comment._id)}
                      disabled={deletingId === comment._id}
                      className="text-sm text-red-400 hover:text-red-300 disabled:opacity-60"
                    >
                      {deletingId === comment._id ? "..." : "Delete"}
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
