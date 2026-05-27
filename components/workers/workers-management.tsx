"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, UserRoundCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiClient } from "@/lib/api-client";
import type { FieldWorker, WorkerLoginDetails } from "@/lib/types";

interface WorkerFormState {
  name: string;
  phone: string;
  loginEmail: string;
  password: string;
  status: FieldWorker["status"];
}

const initialForm: WorkerFormState = {
  name: "",
  phone: "",
  loginEmail: "",
  password: "",
  status: "Available"
};

const statusVariant: Record<FieldWorker["status"], "success" | "default" | "secondary"> = {
  Available: "success",
  "On Route": "default",
  "Off Shift": "secondary"
};

export function WorkersManagement() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<WorkerFormState>(initialForm);
  const [createdLogin, setCreatedLogin] = useState<WorkerLoginDetails | null>(null);

  const workersQuery = useQuery({
    queryKey: ["workers"],
    queryFn: async () => (await apiClient.get<FieldWorker[]>("/workers")).data
  });

  const createWorker = useMutation({
    mutationFn: async () => (await apiClient.post<FieldWorker & { loginDetails: WorkerLoginDetails }>("/workers", form)).data,
    onSuccess: async (worker) => {
      await queryClient.invalidateQueries({ queryKey: ["workers"] });
      setCreatedLogin(worker.loginDetails);
      setForm(initialForm);
    }
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createWorker.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Workers</h2>
          <p className="text-sm text-muted-foreground">Create field worker accounts and manage dispatch availability.</p>
        </div>
        <Dialog
          open={open}
          onOpenChange={(value) => {
            setOpen(value);
            if (!value) {
              setCreatedLogin(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" />
              Add Worker
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Worker Login</DialogTitle>
              <DialogDescription>Set the worker profile and login credentials used by the field app.</DialogDescription>
            </DialogHeader>
            {createdLogin ? (
              <div className="space-y-4 rounded-lg border bg-muted/40 p-4">
                <div className="flex items-center gap-2 font-semibold">
                  <UserRoundCheck className="h-5 w-5 text-emerald-700" />
                  Worker account created
                </div>
                <div className="grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-muted-foreground">Login email</p>
                    <p className="font-medium">{createdLogin.loginEmail}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Temporary password</p>
                    <p className="font-medium">{createdLogin.temporaryPassword}</p>
                  </div>
                </div>
                <Button onClick={() => setOpen(false)}>Done</Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={form.name} onChange={(value) => setForm({ ...form, name: value })} />
                  <Field label="Phone" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
                  <Field label="Login email" type="email" value={form.loginEmail} onChange={(value) => setForm({ ...form, loginEmail: value })} />
                  <Field label="Temporary password" type="password" value={form.password} onChange={(value) => setForm({ ...form, password: value })} />
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Status</Label>
                    <Select value={form.status} onValueChange={(value) => setForm({ ...form, status: value as FieldWorker["status"] })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="On Route">On Route</SelectItem>
                        <SelectItem value="Off Shift">Off Shift</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                  <Button type="submit" disabled={createWorker.isPending}>{createWorker.isPending ? "Creating..." : "Create worker"}</Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Field Worker Accounts</CardTitle>
          <CardDescription>Workers can be assigned delivery and pickup tasks after creation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Login Email</TableHead>
                <TableHead>Active Tasks</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(workersQuery.data ?? []).map((worker) => (
                <TableRow key={worker.id}>
                  <TableCell className="font-medium">{worker.name}</TableCell>
                  <TableCell>{worker.phone}</TableCell>
                  <TableCell>{worker.loginEmail}</TableCell>
                  <TableCell>{worker.activeTasks}</TableCell>
                  <TableCell><Badge variant={statusVariant[worker.status]}>{worker.status}</Badge></TableCell>
                </TableRow>
              ))}
              {!workersQuery.isLoading && (workersQuery.data ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">No workers created yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} required />
    </div>
  );
}
