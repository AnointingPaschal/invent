"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarClock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/lib/api-client";
import type { OperationTask, TaskStatus } from "@/lib/types";

const statusVariant: Record<TaskStatus, "warning" | "default" | "success"> = {
  Pending: "warning",
  "In Progress": "default",
  Completed: "success"
};

export function WorkerTaskList({ mode = "all" }: { mode?: "today" | "all" }) {
  const tasksQuery = useQuery({
    queryKey: ["worker-tasks"],
    queryFn: async () => (await apiClient.get<OperationTask[]>("/worker/tasks")).data
  });

  const tasks = tasksQuery.data ?? [];
  const todayDate = new Date().toDateString();
  const visibleTasks = mode === "today" ? tasks.filter((task) => new Date(task.scheduledAt).toDateString() === todayDate) : tasks;

  return (
    <div className="space-y-3">
      {visibleTasks.map((task) => (
        <Card key={task.id}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle>{task.taskCode}</CardTitle>
                <CardDescription>{task.customer}</CardDescription>
              </div>
              <Badge variant={statusVariant[task.status]}>{task.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{task.address}</p>
              <p className="flex items-center gap-2"><CalendarClock className="h-4 w-4" />{new Date(task.scheduledAt).toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              {task.items.map((item) => (
                <div key={`${task.id}-${item.inventoryItemId}`} className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-sm">
                  <span>{item.itemCode} - {item.type}</span>
                  <Badge variant="outline">Qty {item.quantity}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      {!tasksQuery.isLoading && visibleTasks.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center text-sm text-muted-foreground">No assigned tasks here yet.</CardContent>
        </Card>
      )}
    </div>
  );
}
