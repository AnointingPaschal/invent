import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase-server";

export async function GET() {
  const supabase = createSupabaseAdmin();
  const [inventory, tasks, activity] = await Promise.all([
    supabase.from("inventory_items").select("available_qty,rented_qty"),
    supabase.from("tasks").select("type,status"),
    supabase.from("activity_events").select("*").order("created_at", { ascending: false }).limit(10)
  ]);

  if (inventory.error || tasks.error || activity.error) {
    return NextResponse.json({ message: "Unable to load dashboard data." }, { status: 500 });
  }

  const inventoryRows = inventory.data ?? [];
  const taskRows = tasks.data ?? [];

  return NextResponse.json({
    metrics: {
      totalInventory: inventoryRows.reduce((total, item) => total + item.available_qty + item.rented_qty, 0),
      activeRentals: inventoryRows.reduce((total, item) => total + item.rented_qty, 0),
      pendingPickups: taskRows.filter((task) => task.type === "Pickup" && task.status !== "Completed").length,
      completedDeliveries: taskRows.filter((task) => task.type === "Delivery" && task.status === "Completed").length
    },
    activityEvents: (activity.data ?? []).map((event) => ({
      id: event.id,
      message: event.message,
      timestamp: new Date(event.created_at).toLocaleString(),
      status: event.status
    })),
    rentalTrendData: [],
    workerPerformanceData: []
  });
}
