import { WorkerTaskList } from "@/components/worker/worker-task-list";

export default function WorkerTasksPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">My Tasks</h2>
        <p className="text-sm text-muted-foreground">All deliveries and pickups assigned to you.</p>
      </div>
      <WorkerTaskList />
    </div>
  );
}
