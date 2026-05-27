"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, MapPin, Plus } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/lib/api-client";
import type { EquipmentItem, FieldWorker, OperationTask, TaskStatus, TaskType } from "@/lib/types";

const statusVariant: Record<TaskStatus, "warning" | "default" | "success"> = {
  Pending: "warning",
  "In Progress": "default",
  Completed: "success"
};

interface AssignmentDraft {
  inventoryItemId: string;
  quantity: string;
}

interface TaskFormState {
  type: TaskType;
  customer: string;
  address: string;
  assignedWorkerId: string;
  scheduledAt: string;
  items: AssignmentDraft[];
}

const initialForm: TaskFormState = {
  type: "Delivery",
  customer: "",
  address: "",
  assignedWorkerId: "",
  scheduledAt: "",
  items: [{ inventoryItemId: "", quantity: "1" }]
};

export function TaskManagement() {
  const queryClient = useQueryClient();
  const [selectedTask, setSelectedTask] = useState<OperationTask | null>(null);
  const [form, setForm] = useState<TaskFormState>(initialForm);
  const [open, setOpen] = useState(false);

  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => (await apiClient.get<OperationTask[]>("/tasks")).data
  });
  const workersQuery = useQuery({
    queryKey: ["workers"],
    queryFn: async () => (await apiClient.get<FieldWorker[]>("/workers")).data
  });
  const inventoryQuery = useQuery({
    queryKey: ["inventory"],
    queryFn: async () => (await apiClient.get<EquipmentItem[]>("/inventory")).data
  });

  const createTask = useMutation({
    mutationFn: async () =>
      apiClient.post("/tasks", {
        ...form,
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        items: form.items.map((item) => ({
          inventoryItemId: item.inventoryItemId,
          quantity: Number(item.quantity)
        }))
      }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["tasks"] }),
        queryClient.invalidateQueries({ queryKey: ["inventory"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      ]);
      setForm(initialForm);
      setOpen(false);
    }
  });

  const taskList = tasksQuery.data ?? [];
  const columns = useMemo(
    () =>
      (["Pending", "In Progress", "Completed"] as TaskStatus[]).map((status) => ({
        status,
        tasks: taskList.filter((task) => task.status === status)
      })),
    [taskList]
  );

  const inventoryItems = inventoryQuery.data ?? [];
  const workers = workersQuery.data ?? [];

  const updateAssignment = (index: number, assignment: AssignmentDraft) => {
    setForm((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) => (itemIndex === index ? assignment : item))
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createTask.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Task Management</h2>
          <p className="text-sm text-muted-foreground">Assign inventory quantities to workers for delivery and pickup tasks.</p>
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
              <DialogDescription>Inventory is deducted automatically when a delivery task is created.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Task type</Label>
                  <Select value={form.type} onValueChange={(value) => setForm({ ...form, type: value as TaskType })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Delivery">Delivery</SelectItem>
                      <SelectItem value="Pickup">Pickup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Assign worker</Label>
                  <Select value={form.assignedWorkerId} onValueChange={(value) => setForm({ ...form, assignedWorkerId: value })}>
                    <SelectTrigger><SelectValue placeholder="Select worker" /></SelectTrigger>
                    <SelectContent>
                      {workers.map((worker) => <SelectItem key={worker.id} value={worker.id}>{worker.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <Field label="Customer" value={form.customer} onChange={(value) => setForm({ ...form, customer: value })} className="sm:col-span-2" />
                <Field label="Address" value={form.address} onChange={(value) => setForm({ ...form, address: value })} className="sm:col-span-2" />
                <Field label="Schedule" type="datetime-local" value={form.scheduledAt} onChange={(value) => setForm({ ...form, scheduledAt: value })} className="sm:col-span-2" />
              </div>
              <div className="space-y-3 rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <Label>Inventory assignment</Label>
                  <Button type="button" variant="outline" size="sm" onClick={() => setForm({ ...form, items: [...form.items, { inventoryItemId: "", quantity: "1" }] })}>
                    Add line
                  </Button>
                </div>
                {form.items.map((assignment, index) => {
                  const selectedInventory = inventoryItems.find((item) => item.id === assignment.inventoryItemId);
                  return (
                    <div key={index} className="grid gap-3 sm:grid-cols-[1fr_120px]">
                      <Select value={assignment.inventoryItemId} onValueChange={(value) => updateAssignment(index, { ...assignment, inventoryItemId: value })}>
                        <SelectTrigger><SelectValue placeholder="Select inventory item" /></SelectTrigger>
                        <SelectContent>
                          {inventoryItems.map((item) => (
                            <SelectItem key={item.id} value={item.id}>
                              {item.itemCode} - {item.type} ({item.availableQty} available)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        min={1}
                        max={selectedInventory?.availableQty}
                        value={assignment.quantity}
                        onChange={(event) => updateAssignment(index, { ...assignment, quantity: event.target.value })}
                        required
                      />
                    </div>
                  );
                })}
              </div>
              {createTask.isError && <p className="text-sm text-destructive">Unable to create task. Check worker, schedule, and inventory quantity.</p>}
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createTask.isPending}>{createTask.isPending ? "Creating..." : "Create task"}</Button>
              </div>
            </form>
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
              {column.tasks.map((task) => (
                <button
                  key={task.id}
                  className="w-full rounded-lg border bg-background p-4 text-left transition-colors hover:bg-secondary"
                  onClick={() => setSelectedTask(task)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{task.taskCode}</p>
                      <p className="text-sm text-muted-foreground">{task.customer}</p>
                    </div>
                    <Badge variant={task.type === "Delivery" ? "default" : "secondary"}>{task.type}</Badge>
                  </div>
                  <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{task.address}</p>
                    <p className="flex items-center gap-2"><CalendarClock className="h-4 w-4" />{new Date(task.scheduledAt).toLocaleString()}</p>
                    <p>{task.assignedWorkerName}</p>
                  </div>
                </button>
              ))}
              {!tasksQuery.isLoading && column.tasks.length === 0 && (
                <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">No {column.status.toLowerCase()} tasks.</p>
              )}
            </CardContent>
          </Card>
        ))}
      </section>
      {selectedTask && (
        <Card>
          <CardHeader>
            <CardTitle>Task Detail</CardTitle>
            <CardDescription>{selectedTask.taskCode} assignment, timestamps, and inventory quantities.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <Detail label="Customer" value={selectedTask.customer} />
              <Detail label="Status" value={selectedTask.status} />
              <Detail label="Address" value={selectedTask.address} />
              <Detail label="Worker" value={selectedTask.assignedWorkerName} />
              <Detail label="Scheduled" value={new Date(selectedTask.scheduledAt).toLocaleString()} />
              <Detail label="Completed" value={selectedTask.completedAt ? new Date(selectedTask.completedAt).toLocaleString() : "Not completed"} />
            </div>
            <div className="rounded-lg border p-4">
              <p className="mb-3 text-sm font-semibold">Assigned inventory</p>
              <div className="space-y-2">
                {selectedTask.items.map((item) => (
                  <div key={item.inventoryItemId} className="flex items-center justify-between rounded-md bg-muted/50 p-2 text-sm">
                    <span>{item.itemCode} - {item.type}</span>
                    <Badge variant="outline">Qty {item.quantity}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  className = ""
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label>{label}</Label>
      <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} required />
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
