"use client";

import { create } from "zustand";
import { apiClient } from "@/lib/api-client";
import type { User } from "@/lib/types";

interface AuthState {
  token: string | null;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  login: async (email: string, password: string) => {
    const response = await apiClient.post<{ token: string; user: User }>("/auth/login", { email, password });
    const { token, user } = response.data;
    localStorage.setItem("equipment-dashboard-token", token);
    localStorage.setItem("equipment-dashboard-user", JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem("equipment-dashboard-token");
    localStorage.removeItem("equipment-dashboard-user");
    set({ token: null, user: null });
  },
  hydrate: () => {
    const token = localStorage.getItem("equipment-dashboard-token");
    const userJson = localStorage.getItem("equipment-dashboard-user");
    set({ token, user: userJson ? (JSON.parse(userJson) as User) : null });
  }
}));
