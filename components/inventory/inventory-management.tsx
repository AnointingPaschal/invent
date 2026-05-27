"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiClient } from "@/lib/api-client";
import type { EquipmentCondition, EquipmentItem, EquipmentStatus } from "@/lib/types";

const variantByStatus: Record<EquipmentStatus, "success" | "warning" | "danger" | "secondary"> = {
  Available: "success",
  "Low Stock": "warning",
  Rented: "secondary",
  Maintenance: "danger"
};

interface InventoryFormState {
  itemCode: string;
  type: string;
  availableQty: string;
  rentedQty: string;
  condition: EquipmentCondition;
  status: EquipmentStatus;
  location: string;
  reorderPoint: string;
}

const initialForm: InventoryFormState = {
  itemCode: "",
  type: "",
  availableQty: "0",
  rentedQty: "0",
  condition: "Good",
  status: "Available",
  location: "",
  reorderPoint: "0"
};

export function InventoryManagement() {
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | EquipmentStatus>("All");
  const [form, setForm] = useState<InventoryFormState>(initialForm);
  const [open, setOpen] = useState(false);

  const inventoryQuery = useQuery({
    queryKey: ["inventory"],
    queryFn: async () => (await apiClient.get<EquipmentItem[]>("/inventory")).data
  });

  const createInventory = useMutation({
    mutationFn: async () =>
      apiClient.post("/inventory", {
        ...form,
        availableQty: Number(form.availableQty),
        rentedQty: Number(form.rentedQty),
        reorderPoint: Number(form.reorderPoint)
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["inventory"] });
      setForm(initialForm);
      setOpen(false);
    }
  });

  const items = inventoryQuery.data ?? [];
  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const matchesQuery = `${item.itemCode} ${item.type} ${item.location}`.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = status === "All" || item.status === status;
        return matchesQuery && matchesStatus;
      }),
    [items, query, status]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createInventory.mutate();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Inventory Management</h2>
          <p className="text-sm text-muted-foreground">Track availability, rented quantities, condition, and low-stock risk.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Inventory Item</DialogTitle>
              <DialogDescription>Create a database-backed equipment record for dispatch and rental tracking.</DialogDescription>
            </DialogHeader>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Item code" value={form.itemCode} onChange={(value) => setForm({ ...form, itemCode: value })} />
                <Field label="Item type" value={form.type} onChange={(value) => setForm({ ...form, type: value })} />
                <Field label="Location" value={form.location} onChange={(value) => setForm({ ...form, location: value })} />
                <Field label="Available quantity" type="number" value={form.availableQty} onChange={(value) => setForm({ ...form, availableQty: value })} />
                <Field label="Rented quantity" type="number" value={form.rentedQty} onChange={(value) => setForm({ ...form, rentedQty: value })} />
                <Field label="Reorder point" type="number" value={form.reorderPoint} onChange={(value) => setForm({ ...form, reorderPoint: value })} />
                <div className="space-y-2">
                  <Label>Condition</Label>
                  <Select value={form.condition} onValueChange={(value) => setForm({ ...form, condition: value as EquipmentCondition })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Excellent">Excellent</SelectItem>
                      <SelectItem value="Good">Good</SelectItem>
                      <SelectItem value="Needs Repair">Needs Repair</SelectItem>
                      <SelectItem value="Damaged">Damaged</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(value) => setForm({ ...form, status: value as EquipmentStatus })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Available">Available</SelectItem>
                      <SelectItem value="Low Stock">Low Stock</SelectItem>
                      <SelectItem value="Rented">Rented</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={createInventory.isPending}>{createInventory.isPending ? "Saving..." : "Save item"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Equipment Catalog</CardTitle>
          <CardDescription>Search by item, type, or yard location.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 grid gap-3 md:grid-cols-[1fr_220px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search inventory" value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
            <Select value={status} onValueChange={(value) => setStatus(value as "All" | EquipmentStatus)}>
              <SelectTrigger><SelectValue placeholder="Filter status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All statuses</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Low Stock">Low Stock</SelectItem>
                <SelectItem value="Rented">Rented</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Available Qty</TableHead>
                <TableHead>Rented Qty</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.itemCode}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>
                    <span className={item.availableQty <= item.reorderPoint ? "font-semibold text-amber-700" : ""}>{item.availableQty}</span>
                  </TableCell>
                  <TableCell>{item.rentedQty}</TableCell>
                  <TableCell>{item.condition}</TableCell>
                  <TableCell><Badge variant={variantByStatus[item.status]}>{item.status}</Badge></TableCell>
                </TableRow>
              ))}
              {!inventoryQuery.isLoading && filteredItems.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No inventory records found.</TableCell>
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
