import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const inventorySchema = z.object({
  itemCode: z.string().min(2),
  type: z.string().min(2),
  availableQty: z.coerce.number().int().min(0),
  rentedQty: z.coerce.number().int().min(0).default(0),
  condition: z.enum(["Excellent", "Good", "Needs Repair", "Damaged"]),
  status: z.enum(["Available", "Low Stock", "Rented", "Maintenance"]),
  location: z.string().min(2),
  reorderPoint: z.coerce.number().int().min(0)
});

export async function GET() {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase.from("inventory_items").select("*").order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(
    data.map((item) => ({
      id: item.id,
      itemCode: item.item_code,
      type: item.type,
      availableQty: item.available_qty,
      rentedQty: item.rented_qty,
      condition: item.condition,
      status: item.status,
      location: item.location,
      reorderPoint: item.reorder_point
    }))
  );
}

export async function POST(request: Request) {
  const payload = inventorySchema.parse(await request.json());
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("inventory_items")
    .insert({
      item_code: payload.itemCode,
      type: payload.type,
      available_qty: payload.availableQty,
      rented_qty: payload.rentedQty,
      condition: payload.condition,
      status: payload.status,
      location: payload.location,
      reorder_point: payload.reorderPoint
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }

  return NextResponse.json({
    id: data.id,
    itemCode: data.item_code,
    type: data.type,
    availableQty: data.available_qty,
    rentedQty: data.rented_qty,
    condition: data.condition,
    status: data.status,
    location: data.location,
    reorderPoint: data.reorder_point
  });
}
