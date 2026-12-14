import { useRef, useState } from "react";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { createPost } from "./apis/feed.api";

export default function CreatePost({ onCreated }: { onCreated: () => void }) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!body.trim() && !image) {
      toast.error("Write something or add an image");
      return;
    }

    const formData = new FormData();
    if (body.trim()) formData.append("body", body);
    if (image) formData.append("image", image);

    setIsLoading(true);
    try {
      await createPost(formData);
      toast.success("Post created");
      setBody("");
      setImage(null);
      if (fileRef.current) fileRef.current.value = "";
      onCreated();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to create post");
      } else {
        toast.error("Failed to create post");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-gray-800 bg-gray-900 p-4 shadow-lg"
    >
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What's on your mind?"
        rows={3}
        className="w-full resize-none rounded-xl bg-gray-800 p-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-600"
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          className="max-h-60 rounded-xl"
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          className="w-full text-sm text-gray-400 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gray-800 file:px-3 file:py-2 file:text-gray-200 hover:file:bg-gray-700"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          {isLoading ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
}
