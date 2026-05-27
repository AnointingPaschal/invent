import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { signSession } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const loginSchema = z.object({
  loginEmail: z.string().email(),
  password: z.string().min(1)
});

export async function POST(request: Request) {
  const payload = loginSchema.parse(await request.json());
  const supabase = createSupabaseAdmin();

  const { data: worker, error } = await supabase
    .from("workers")
    .select("id,name,phone,login_email,password_hash,status")
    .eq("login_email", payload.loginEmail)
    .single();

  if (error || !worker) {
    return NextResponse.json({ message: "Invalid worker login details." }, { status: 401 });
  }

  const validPassword = await bcrypt.compare(payload.password, worker.password_hash);
  if (!validPassword) {
    return NextResponse.json({ message: "Invalid worker login details." }, { status: 401 });
  }

  const token = signSession({ workerId: worker.id, loginEmail: worker.login_email, role: "Field Worker" });

  return NextResponse.json({
    token,
    worker: {
      id: worker.id,
      name: worker.name,
      phone: worker.phone,
      loginEmail: worker.login_email,
      status: worker.status,
      activeTasks: 0
    }
  });
}
