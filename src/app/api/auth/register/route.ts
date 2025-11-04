import { NextRequest, NextResponse } from "next/server";
import { addUser, getUserByEmail, User, users } from "@/app/lib/users";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, password } = body;
  console.log("Registering user:", body);
  if (!name || !email || !password) {
    return NextResponse.json(
      { message: "All fields required" },
      { status: 400 }
    );
  }

  if (getUserByEmail(email)) {
    return NextResponse.json(
      { message: "Email already exists" },
      { status: 400 }
    );
  }

  const newUser: User = { id: Date.now().toString(), name, email, password };
  addUser(newUser);

  return NextResponse.json(
    { message: "User registered successfully" },
    { status: 200 }
  );
}
