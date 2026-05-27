"use client";

import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/lib/api-client";
import type { FieldWorker } from "@/lib/types";

export default function WorkerProfilePage() {
  const profileQuery = useQuery({
    queryKey: ["worker-profile"],
    queryFn: async () => (await apiClient.get<FieldWorker>("/worker/me")).data
  });

  const worker = profileQuery.data;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Profile</h2>
        <p className="text-sm text-muted-foreground">Your worker account and assignment summary.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{worker?.name ?? "Worker"}</CardTitle>
          <CardDescription>{worker?.loginEmail ?? "Loading profile..."}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <ProfileItem label="Phone" value={worker?.phone ?? "-"} />
          <ProfileItem label="Active tasks" value={String(worker?.activeTasks ?? 0)} />
          <div className="rounded-md border p-3">
            <p className="text-xs uppercase text-muted-foreground">Status</p>
            <div className="mt-2"><Badge>{worker?.status ?? "Available"}</Badge></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-xs uppercase text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
