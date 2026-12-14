import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function GuestRoute({ children }: { children: ReactNode }) {
  const { token } = useAuth();

  if (token) return <Navigate to="/feed" replace />;

  return <>{children}</>;
}
