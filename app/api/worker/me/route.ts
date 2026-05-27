import { NextResponse } from "next/server";
import { getBearerSession } from "@/lib/request-auth";
import { createSupabaseAdmin } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const session = getBearerSession(request) as { workerId?: string } | null;
  if (!session?.workerId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdmin();
  const { data: worker, error } = await supabase
    .from("workers")
    .select("id,name,phone,login_email,status,tasks(id)")
    .eq("id", session.workerId)
    .single();

  if (error || !worker) {
    return NextResponse.json({ message: "Worker not found." }, { status: 404 });
  }

  return NextResponse.json({
    id: worker.id,
    name: worker.name,
    phone: worker.phone,
    loginEmail: worker.login_email,
    status: worker.status,
    activeTasks: worker.tasks?.length ?? 0
  });
}
