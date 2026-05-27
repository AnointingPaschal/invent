"use client";

import { Activity, CheckCircle2, ClipboardList, Package } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { activityEvents, inventoryItems, rentalTrendData, tasks, workerPerformanceData } from "@/lib/mock-data";

const statusVariant = {
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "default"
} as const;

export function AnalyticsDashboard() {
  const totalInventory = inventoryItems.reduce((total, item) => total + item.availableQty + item.rentedQty, 0);
  const activeRentals = inventoryItems.reduce((total, item) => total + item.rentedQty, 0);
  const pendingPickups = tasks.filter((task) => task.type === "Pickup" && task.status !== "Completed").length;
  const completedDeliveries = tasks.filter((task) => task.type === "Delivery" && task.status === "Completed").length;

  const metrics = [
    { label: "Total Inventory", value: totalInventory, icon: Package, note: "Tracked units across all yards" },
    { label: "Active Rentals", value: activeRentals, icon: Activity, note: "Currently assigned to customers" },
    { label: "Pending Pickups", value: pendingPickups, icon: ClipboardList, note: "Awaiting field completion" },
    { label: "Completed Deliveries", value: completedDeliveries, icon: CheckCircle2, note: "Closed today" }
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label}>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{metric.label}</CardTitle>
                <Icon className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{metric.value}</div>
                <p className="mt-1 text-sm text-muted-foreground">{metric.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card>
          <CardHeader>
            <CardTitle>Rental Trends</CardTitle>
            <CardDescription>Monthly rentals and pickup completions.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rentalTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="rentals" stroke="#0f5ea8" strokeWidth={3} />
                <Line type="monotone" dataKey="pickups" stroke="#0f8b8d" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Live task updates from Socket.IO events.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activityEvents.map((event) => (
              <div key={event.id} className="flex gap-3 rounded-md border p-3">
                <Badge variant={statusVariant[event.status]}>{event.timestamp}</Badge>
                <p className="text-sm">{event.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>Worker Performance</CardTitle>
          <CardDescription>Completed tasks compared with delayed tasks.</CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={workerPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" fill="#0f8b8d" radius={[4, 4, 0, 0]} />
              <Bar dataKey="delayed" fill="#d97706" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
