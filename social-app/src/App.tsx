import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import GuestRoute from "./components/routes/GuestRoute";
import Layout from "./components/layout/Layout";
import Feed from "./features/Feed/Feed";
import AuthPage from "./features/auth/AuthPage";
import PostDetails from "./features/posts/PostDetails";
import Profile from "./features/Profile/Profile";
import NotFound from "./features/NotFound/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <GuestRoute>
        <AuthPage />
      </GuestRoute>
    ),
  },

  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "feed", element: <Feed /> },
      { path: "posts/:postId", element: <PostDetails /> },
      { path: "profile", element: <Profile /> },
      { path: "home", element: <Navigate to="/feed" replace /> },
    ],
  },

  { path: "*", element: <NotFound /> },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  );
}
