import { createContext } from "react";
import type { ProfileUser } from "../interfaces/feed.interface";

export type AuthContextType = {
  token: string | null;
  user: ProfileUser | null;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);