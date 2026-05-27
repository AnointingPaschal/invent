import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const workerSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(5),
  loginEmail: z.string().email(),
  password: z.string().min(8),
  status: z.enum(["Available", "On Route", "Off Shift"]).default("Available")
});

export async function GET() {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("workers")
    .select("id,name,phone,login_email,status,tasks(id)")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(
    data.map((worker) => ({
      id: worker.id,
      name: worker.name,
      phone: worker.phone,
      loginEmail: worker.login_email,
      status: worker.status,
      activeTasks: worker.tasks?.length ?? 0
    }))
  );
}

export async function POST(request: Request) {
  const payload = workerSchema.parse(await request.json());
  const supabase = createSupabaseAdmin();
  const passwordHash = await bcrypt.hash(payload.password, 12);

  const { data, error } = await supabase
    .from("workers")
    .insert({
      name: payload.name,
      phone: payload.phone,
      login_email: payload.loginEmail,
      password_hash: passwordHash,
      status: payload.status
    })
    .select("id,name,phone,login_email,status")
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }

  return NextResponse.json({
    id: data.id,
    name: data.name,
    phone: data.phone,
    loginEmail: data.login_email,
    status: data.status,
    activeTasks: 0,
    loginDetails: {
      loginEmail: data.login_email,
      temporaryPassword: payload.password
    }
  });
}
