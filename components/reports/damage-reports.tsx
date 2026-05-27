"use client";

import Image from "next/image";
import { Wrench } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { damageReports } from "@/lib/mock-data";
import type { DamageReport, DamageStatus, Severity } from "@/lib/types";

const severityVariant: Record<Severity, "secondary" | "warning" | "danger"> = {
  Low: "secondary",
  Medium: "warning",
  High: "danger",
  Critical: "danger"
};

export function DamageReports() {
  const [reports, setReports] = useState<DamageReport[]>(damageReports);

  const updateStatus = (id: string, status: DamageStatus) => {
    setReports((current) => current.map((report) => (report.id === id ? { ...report, status } : report)));
  };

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
              <Image src={report.imageUrl} alt={`Damage report ${report.id}`} width={440} height={280} className="h-44 w-full rounded-md object-cover" />
              <div className="space-y-4">
                <p className="text-sm">{report.description}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{new Date(report.timestamp).toLocaleString()}</Badge>
                  <Badge variant={report.status === "Decommissioned" ? "danger" : "default"}>{report.status}</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => updateStatus(report.id, "For Repair")}>
                    <Wrench className="h-4 w-4" />
                    Mark repair
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => updateStatus(report.id, "Decommissioned")}>
                    Decommission
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
