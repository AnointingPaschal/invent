"use client";

import { create } from "zustand";
import { apiClient } from "@/lib/api-client";
import type { FieldWorker } from "@/lib/types";

interface WorkerAuthState {
  token: string | null;
  worker: FieldWorker | null;
  login: (loginEmail: string, password: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
}

export const useWorkerAuthStore = create<WorkerAuthState>((set) => ({
  token: null,
  worker: null,
  login: async (loginEmail: string, password: string) => {
    const response = await apiClient.post<{ token: string; worker: FieldWorker }>("/worker/auth/login", {
      loginEmail,
      password
    });
    const { token, worker } = response.data;
    localStorage.setItem("equipment-worker-token", token);
    localStorage.setItem("equipment-worker-profile", JSON.stringify(worker));
    set({ token, worker });
  },
  logout: () => {
    localStorage.removeItem("equipment-worker-token");
    localStorage.removeItem("equipment-worker-profile");
    set({ token: null, worker: null });
  },
  hydrate: () => {
    const token = localStorage.getItem("equipment-worker-token");
    const workerJson = localStorage.getItem("equipment-worker-profile");
    set({ token, worker: workerJson ? (JSON.parse(workerJson) as FieldWorker) : null });
  }
}));
