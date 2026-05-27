import { WorkerTaskList } from "@/components/worker/worker-task-list";

export default function WorkerTodayPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Today</h2>
        <p className="text-sm text-muted-foreground">Tasks scheduled for your route today.</p>
      </div>
      <WorkerTaskList mode="today" />
    </div>
  );
}
