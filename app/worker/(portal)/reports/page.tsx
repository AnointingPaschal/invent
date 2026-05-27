"use client";

import { FormEvent, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiClient } from "@/lib/api-client";
import type { EquipmentItem, Severity } from "@/lib/types";

export default function WorkerReportsPage() {
  const [itemId, setItemId] = useState("");
  const [severity, setSeverity] = useState<Severity>("Medium");
  const [description, setDescription] = useState("");

  const inventoryQuery = useQuery({
    queryKey: ["inventory"],
    queryFn: async () => (await apiClient.get<EquipmentItem[]>("/inventory")).data
  });

  const createReport = useMutation({
    mutationFn: async () => apiClient.post("/worker/reports", { itemId: itemId || undefined, severity, description }),
    onSuccess: () => {
      setItemId("");
      setSeverity("Medium");
      setDescription("");
    }
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createReport.mutate();
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Report Damage</h2>
        <p className="text-sm text-muted-foreground">Submit equipment issues from the field.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>New Fault Report</CardTitle>
          <CardDescription>Reports go directly to the admin damage queue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label>Inventory item</Label>
              <Select value={itemId} onValueChange={setItemId}>
                <SelectTrigger><SelectValue placeholder="Select item if known" /></SelectTrigger>
                <SelectContent>
                  {(inventoryQuery.data ?? []).map((item) => (
                    <SelectItem key={item.id} value={item.id}>{item.itemCode} - {item.type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Severity</Label>
              <Select value={severity} onValueChange={(value) => setSeverity(value as Severity)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the damage or fault" required />
            </div>
            {createReport.isSuccess && <p className="text-sm text-emerald-700">Report submitted.</p>}
            {createReport.isError && <p className="text-sm text-destructive">Unable to submit report.</p>}
            <Button type="submit" disabled={createReport.isPending}>
              <Send className="h-4 w-4" />
              {createReport.isPending ? "Submitting..." : "Submit report"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
