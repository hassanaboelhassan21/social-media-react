import { useEffect, useState, type ReactNode } from "react";
import { isAxiosError } from "axios";
import type { ProfileUser } from "../interfaces/feed.interface";
import { getProfile } from "../features/Profile/profile.api";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("userToken"),
  );
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [isLoading, setIsLoading] = useState(
    Boolean(localStorage.getItem("userToken")),
  );

  useEffect(() => {
    if (!token) return;

    async function loadUser() {
      try {
        const payload = await getProfile();
        setUser(payload?.data?.user ?? null);
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
          localStorage.removeItem("userToken");
          setToken(null);
          setUser(null);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();
  }, [token]);

  function login(newToken: string) {
    localStorage.setItem("userToken", newToken);
    setToken(newToken);
  }

  function logout() {
    localStorage.removeItem("userToken");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
