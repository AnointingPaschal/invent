"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiClient } from "@/lib/api-client";
import type { DamageReport, Severity } from "@/lib/types";

const severityVariant: Record<Severity, "secondary" | "warning" | "danger"> = {
  Low: "secondary",
  Medium: "warning",
  High: "danger",
  Critical: "danger"
};

export function DamageReports() {
  const reportsQuery = useQuery({
    queryKey: ["reports"],
    queryFn: async () => (await apiClient.get<DamageReport[]>("/reports")).data
  });

  const reports = reportsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Damage & Fault Reports</h2>
        <p className="text-sm text-muted-foreground">Review field-submitted images, severity, descriptions, and repair actions.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{report.id}</CardTitle>
                  <CardDescription>{report.itemId} reported by {report.reportedBy}</CardDescription>
                </div>
                <Badge variant={severityVariant[report.severity]}>{report.severity}</Badge>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-[220px_1fr]">
              {report.imageUrl ? (
                <Image src={report.imageUrl} alt={`Damage report ${report.id}`} width={440} height={280} className="h-44 w-full rounded-md object-cover" />
              ) : (
                <div className="flex h-44 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">No image</div>
              )}
              <div className="space-y-4">
                <p className="text-sm">{report.description}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{new Date(report.timestamp).toLocaleString()}</Badge>
                  <Badge variant={report.status === "Decommissioned" ? "danger" : "default"}>{report.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {!reportsQuery.isLoading && reports.length === 0 && (
          <Card className="xl:col-span-2">
            <CardContent className="p-10 text-center text-sm text-muted-foreground">No damage reports submitted yet.</CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
