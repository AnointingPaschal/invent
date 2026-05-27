"use client";

import Image from "next/image";
import { CalendarClock, ImageIcon, MapPin, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { inventoryItems, tasks, workers } from "@/lib/mock-data";
import type { OperationTask, TaskStatus } from "@/lib/types";

const statusVariant: Record<TaskStatus, "warning" | "default" | "success"> = {
  Pending: "warning",
  "In Progress": "default",
  Completed: "success"
};

export function TaskManagement() {
  const [taskList, setTaskList] = useState<OperationTask[]>(tasks);
  const [selectedTask, setSelectedTask] = useState<OperationTask | null>(tasks[1]);
  const [open, setOpen] = useState(false);
  const columns = useMemo(
    () =>
      (["Pending", "In Progress", "Completed"] as TaskStatus[]).map((status) => ({
        status,
        tasks: taskList.filter((task) => task.status === status)
      })),
    [taskList]
  );

  const createTask = () => {
    setTaskList((current) => [
      {
        id: `TASK-${2500 + current.length}`,
        type: "Delivery",
        status: "Pending",
        customer: "New Site Dispatch",
        address: "4020 Field Ops Way",
        gps: "33.7567,-84.3901",
        assignedWorkerId: "W-02",
        scheduledAt: "2026-05-28T13:00:00Z",
        itemIds: ["EQ-1001", "EQ-1332"],
        proofImages: []
      },
      ...current
    ]);
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Task Management</h2>
          <p className="text-sm text-muted-foreground">Assign delivery and pickup work with equipment, worker, address, and GPS context.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Delivery or Pickup Task</DialogTitle>
              <DialogDescription>Dispatch a worker with the right equipment and location details.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Task type</Label>
                <Select defaultValue="Delivery">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Delivery">Delivery</SelectItem>
                    <SelectItem value="Pickup">Pickup</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Assign worker</Label>
                <Select defaultValue="W-02">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {workers.map((worker) => <SelectItem key={worker.id} value={worker.id}>{worker.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Customer</Label>
                <Input defaultValue="New Site Dispatch" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Address</Label>
                <Input defaultValue="4020 Field Ops Way" />
              </div>
              <div className="space-y-2">
                <Label>GPS coordinates</Label>
                <Input defaultValue="33.7567,-84.3901" />
              </div>
              <div className="space-y-2">
                <Label>Equipment</Label>
                <Select defaultValue="EQ-1001">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {inventoryItems.map((item) => <SelectItem key={item.id} value={item.id}>{item.type}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={createTask}>Create task</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <section className="grid gap-4 xl:grid-cols-3">
        {columns.map((column) => (
          <Card key={column.status}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{column.status}</CardTitle>
                <Badge variant={statusVariant[column.status]}>{column.tasks.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {column.tasks.map((task) => {
                const worker = workers.find((entry) => entry.id === task.assignedWorkerId);
                return (
                  <button
                    key={task.id}
                    className="w-full rounded-lg border bg-background p-4 text-left transition-colors hover:bg-secondary"
                    onClick={() => setSelectedTask(task)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{task.id}</p>
                        <p className="text-sm text-muted-foreground">{task.customer}</p>
                      </div>
                      <Badge variant={task.type === "Delivery" ? "default" : "secondary"}>{task.type}</Badge>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{task.address}</p>
                      <p className="flex items-center gap-2"><CalendarClock className="h-4 w-4" />{new Date(task.scheduledAt).toLocaleString()}</p>
                      <p>{worker?.name ?? "Unassigned"}</p>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </section>
      {selectedTask && (
        <Card>
          <CardHeader>
            <CardTitle>Task Detail</CardTitle>
            <CardDescription>{selectedTask.id} proof of delivery, timestamps, and equipment.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <Detail label="Customer" value={selectedTask.customer} />
              <Detail label="Status" value={selectedTask.status} />
              <Detail label="Address" value={selectedTask.address} />
              <Detail label="GPS" value={selectedTask.gps} />
              <Detail label="Scheduled" value={new Date(selectedTask.scheduledAt).toLocaleString()} />
              <Detail label="Completed" value={selectedTask.completedAt ? new Date(selectedTask.completedAt).toLocaleString() : "Not completed"} />
            </div>
            <div className="rounded-lg border p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold"><ImageIcon className="h-4 w-4" />Proof images</p>
              {selectedTask.proofImages.length ? (
                <div className="space-y-3">
                  {selectedTask.proofImages.map((src) => (
                    <Image key={src} src={src} alt="Worker uploaded proof" width={560} height={320} className="h-44 w-full rounded-md object-cover" />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No proof images uploaded yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <p className="text-xs uppercase text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
