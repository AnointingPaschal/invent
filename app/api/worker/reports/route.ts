import { NextResponse } from "next/server";
import { z } from "zod";
import { getBearerSession } from "@/lib/request-auth";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const reportSchema = z.object({
  itemId: z.string().uuid().optional(),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
  description: z.string().min(10)
});

export async function POST(request: Request) {
  const session = getBearerSession(request) as { workerId?: string } | null;
  if (!session?.workerId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const payload = reportSchema.parse(await request.json());
  const supabase = createSupabaseAdmin();
  const { data: worker } = await supabase.from("workers").select("name").eq("id", session.workerId).single();
  const { error } = await supabase.from("damage_reports").insert({
    item_id: payload.itemId ?? null,
    reported_by: worker?.name ?? "Field Worker",
    severity: payload.severity,
    status: "Reported",
    description: payload.description
  });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
