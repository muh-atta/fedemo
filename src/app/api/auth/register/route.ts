import { NextRequest, NextResponse } from "next/server";
import { addUser, getUserByEmail } from "@/app/lib/users";

export async function POST(req: NextRequest) {
  try {

  const { name, email, password } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json({ error: "All fields required" }, { status: 400 });
  }

    const existing = await getUserByEmail(email);
  if (existing) {
    return NextResponse.json({ error: "User already exists" },
      { status: 400 });
    }
    const user = await addUser(name, email, password);

    const res = NextResponse.json({
      ok: true,
      user: { id: user.id, name: user.name, email: user.email },
    });
    return res;
  } catch (err: any) {
    console.log("Registration error:", err);
    return NextResponse.json({ error: err?.message || "Registration failed" }, { status: 500 });
  }
}
