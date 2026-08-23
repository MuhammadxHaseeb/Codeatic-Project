import { create } from "zustand";

import type { User } from "../models/User";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthState = {
  user: User | null;
  status: AuthStatus;

  setUser: (user: User) => void;
  clearUser: () => void;
  setUnauthenticated: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: "loading",

  setUser: (user) => set({ user, status: "authenticated" }),
  clearUser: () => set({ user: null, status: "unauthenticated" }),
  setUnauthenticated: () => set({ user: null, status: "unauthenticated" }),
}));
