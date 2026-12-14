import { Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function NotFound() {
  const { token } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950 px-4 text-center text-white">
      <h1 className="text-7xl font-extrabold text-blue-500">404</h1>
      <p className="text-xl font-semibold">Page not found</p>
      <p className="max-w-sm text-gray-400">
        The page you are looking for doesn't exist or has been moved.
      </p>

      <Link
        to={token ? "/feed" : "/"}
        className="mt-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
      >
        {token ? "Back to feed" : "Back to login"}
      </Link>
    </div>
  );
}
