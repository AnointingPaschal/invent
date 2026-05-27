import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  timeout: 10000
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const requestUrl = config.url ?? "";
    const token = requestUrl.startsWith("/worker")
      ? localStorage.getItem("equipment-worker-token")
      : localStorage.getItem("equipment-dashboard-token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
