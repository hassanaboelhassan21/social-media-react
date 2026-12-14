import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getFeed } from "./apis/feed.api";
import type { PostInterface } from "../../interfaces/feed.interface";
import FeedItem from "./FeedItem";
import CreatePost from "./CreatePost";
import PostSkeleton from "./PostSkeleton";

export default function Feed() {
  const [postsArr, setPostsArr] = useState<PostInterface[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    async function loadPosts() {
      try {
        const payload = await getFeed();
        setPostsArr(payload?.data?.posts);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Something went wrong";
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    }

    loadPosts();
  }, [refreshKey]);

  function refreshPosts() {
    setRefreshKey((key) => key + 1);
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-5 p-4 py-6">
        {[1, 2, 3].map((n) => (
          <PostSkeleton key={n} />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 py-6">
      <CreatePost onCreated={refreshPosts} />

      {postsArr?.map((post) => (
        <FeedItem
          key={post._id}
          post={post}
          onDeleted={refreshPosts}
          onUpdated={refreshPosts}
        />
      ))}
    </div>
  );
}
