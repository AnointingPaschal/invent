import { NextResponse } from "next/server";
import { getBearerSession } from "@/lib/request-auth";
import { createSupabaseAdmin } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const session = getBearerSession(request) as { workerId?: string } | null;
  if (!session?.workerId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("tasks")
    .select("*, task_items(quantity, inventory_items(id,item_code,type))")
    .eq("worker_id", session.workerId)
    .order("scheduled_at", { ascending: true });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(
    data.map((task) => ({
      id: task.id,
      taskCode: task.task_code,
      type: task.type,
      status: task.status,
      customer: task.customer,
      address: task.address,
      assignedWorkerId: task.worker_id,
      assignedWorkerName: "",
      scheduledAt: task.scheduled_at,
      completedAt: task.completed_at,
      proofImages: [],
      items: task.task_items.map((item: { quantity: number; inventory_items: { id: string; item_code: string; type: string } }) => ({
        inventoryItemId: item.inventory_items.id,
        itemCode: item.inventory_items.item_code,
        type: item.inventory_items.type,
        quantity: item.quantity
      }))
    }))
  );
}
