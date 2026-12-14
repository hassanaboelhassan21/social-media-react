import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import type { PostInterface } from "../../interfaces/feed.interface";
import { getPost } from "../Feed/apis/feed.api";
import FeedItem from "../Feed/FeedItem";

export default function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<PostInterface | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    async function loadPost() {
      if (!postId) return;

      try {
        const payload = await getPost(postId);
        setPost(payload?.data?.post);
      } catch (error) {
        if (isAxiosError(error)) {
          toast.error(error.response?.data?.message || "Failed to load post");
        } else {
          toast.error("Failed to load post");
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadPost();
  }, [postId, refreshKey]);

  if (isLoading) {
    return <p className="py-10 text-center text-gray-400">Loading...</p>;
  }

  if (!post) {
    return <p className="py-10 text-center text-gray-400">Post not found</p>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 py-6">
      <FeedItem
        post={post}
        onDeleted={() => navigate("/feed")}
        onUpdated={() => setRefreshKey((key) => key + 1)}
        isDetails
      />
    </div>
  );
}
