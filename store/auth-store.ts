"use client";

import { create } from "zustand";
import type { User } from "@/lib/types";

interface AuthState {
  token: string | null;
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  hydrate: () => void;
}

const demoUser: User = {
  id: "U-100",
  name: "Morgan Blake",
  email: "admin@rentalops.test",
  role: "Operations Manager"
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  login: (email: string) => {
    const token = `demo-jwt-${Date.now()}`;
    const user = { ...demoUser, email };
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
