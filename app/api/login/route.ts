import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password required" }, { status: 400 });
    }

    // Simple validation for demo: accept when password === "password"
    // Replace this block with your own user lookup/verification.
    if (password !== "password") {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const user = { id: email, email };
    const token = createSession(user);

    const secure = process.env.NODE_ENV === "production" ? "Secure; " : "";
    const cookie = `session=${token}; HttpOnly; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Strict; ${secure}`;

    const res = NextResponse.json({ user }, { status: 200 });
    res.headers.set("Set-Cookie", cookie);
    return res;
  } catch (err: any) {
    return NextResponse.json({ message: err?.message || "Login error" }, { status: 500 });
  }
}
