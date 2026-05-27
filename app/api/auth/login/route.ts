import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { signSession } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase-server";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export async function POST(request: Request) {
  const payload = loginSchema.parse(await request.json());
  const supabase = createSupabaseAdmin();

  const { data: user, error } = await supabase
    .from("admin_users")
    .select("id,name,email,password_hash,role")
    .eq("email", payload.email)
    .single();

  if (error || !user) {
    return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  }

  const validPassword = await bcrypt.compare(payload.password, user.password_hash);
  if (!validPassword) {
    return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  }

  const token = signSession({ userId: user.id, email: user.email, role: user.role });

  return NextResponse.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
}
