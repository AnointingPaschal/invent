"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useWorkerAuthStore } from "@/store/worker-auth-store";

export function WorkerAuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { token, hydrate } = useWorkerAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate();
    setReady(true);
  }, [hydrate]);

  useEffect(() => {
    if (ready && !token && pathname !== "/worker/login") {
      router.replace("/worker/login");
    }
  }, [pathname, ready, router, token]);

  if (!ready || (!token && pathname !== "/worker/login")) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">Loading worker portal...</div>;
  }

  return <>{children}</>;
}
