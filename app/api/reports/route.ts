import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase-server";

export async function GET() {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase.from("damage_reports").select("*").order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(
    data.map((report) => ({
      id: report.id,
      itemId: report.item_id,
      reportedBy: report.reported_by,
      severity: report.severity,
      status: report.status,
      description: report.description,
      imageUrl: report.image_url,
      timestamp: report.created_at
    }))
  );
}
