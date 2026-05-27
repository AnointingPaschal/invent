import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const taskSchema = z.object({
  type: z.enum(["Delivery", "Pickup"]).default("Delivery"),
  customer: z.string().min(2),
  address: z.string().min(2),
  assignedWorkerId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  items: z.array(
    z.object({
      inventoryItemId: z.string().uuid(),
      quantity: z.coerce.number().int().positive()
    })
  ).min(1)
});

export async function GET() {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("tasks")
    .select("*, workers(name), task_items(quantity, inventory_items(id,item_code,type))")
    .order("created_at", { ascending: false });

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
      assignedWorkerName: task.workers?.name ?? "Unassigned",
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

export async function POST(request: Request) {
  const payload = taskSchema.parse(await request.json());
  const supabase = createSupabaseAdmin();
  const taskCode = `TASK-${Date.now().toString().slice(-8)}`;

  const { data: taskId, error } = await supabase.rpc("create_delivery_task", {
    task_payload: {
      task_code: taskCode,
      type: payload.type,
      customer: payload.customer,
      address: payload.address,
      worker_id: payload.assignedWorkerId,
      scheduled_at: payload.scheduledAt
    },
    assigned_items: payload.items.map((item) => ({
      inventory_item_id: item.inventoryItemId,
      quantity: item.quantity
    }))
  });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }

  return NextResponse.json({ id: taskId, taskCode }, { status: 201 });
}
