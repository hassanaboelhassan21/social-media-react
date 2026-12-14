export default function PostSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 p-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gray-800" />

        <div className="space-y-2">
          <div className="h-3 w-32 rounded bg-gray-800" />
          <div className="h-3 w-20 rounded bg-gray-800" />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-gray-800" />
        <div className="h-3 w-2/3 rounded bg-gray-800" />
      </div>

      <div className="mt-4 h-48 rounded-xl bg-gray-800" />
    </div>
  );
}
