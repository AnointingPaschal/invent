"use client";

import { Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { inventoryItems } from "@/lib/mock-data";
import type { EquipmentItem, EquipmentStatus } from "@/lib/types";

const variantByStatus: Record<EquipmentStatus, "success" | "warning" | "danger" | "secondary"> = {
  Available: "success",
  "Low Stock": "warning",
  Rented: "secondary",
  Maintenance: "danger"
};

export function InventoryManagement() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | EquipmentStatus>("All");
  const [items, setItems] = useState<EquipmentItem[]>(inventoryItems);
  const [open, setOpen] = useState(false);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const matchesQuery = `${item.id} ${item.type} ${item.location}`.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = status === "All" || item.status === status;
        return matchesQuery && matchesStatus;
      }),
    [items, query, status]
  );

  const addDemoItem = () => {
    setItems((current) => [
      {
        id: `EQ-${Math.floor(1400 + Math.random() * 300)}`,
        type: "Portable Light Tower",
        availableQty: 6,
        rentedQty: 0,
        condition: "Excellent",
        status: "Available",
        location: "Main Depot",
        reorderPoint: 3
      },
      ...current
    ]);
    setOpen(false);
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
              <DialogDescription>Create a new equipment record for dispatch and rental tracking.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Item type</Label>
                <Input defaultValue="Portable Light Tower" />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input defaultValue="Main Depot" />
              </div>
              <div className="space-y-2">
                <Label>Available quantity</Label>
                <Input type="number" defaultValue={6} />
              </div>
              <div className="space-y-2">
                <Label>Reorder point</Label>
                <Input type="number" defaultValue={3} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={addDemoItem}>Save item</Button>
            </div>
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
              <SelectTrigger>
                <SelectValue placeholder="Filter status" />
              </SelectTrigger>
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
                <TableHead>Item ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Available Qty</TableHead>
                <TableHead>Rented Qty</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>
                    <span className={item.availableQty <= item.reorderPoint ? "font-semibold text-amber-700" : ""}>{item.availableQty}</span>
                  </TableCell>
                  <TableCell>{item.rentedQty}</TableCell>
                  <TableCell>{item.condition}</TableCell>
                  <TableCell><Badge variant={variantByStatus[item.status]}>{item.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" aria-label={`Delete ${item.id}`} onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
