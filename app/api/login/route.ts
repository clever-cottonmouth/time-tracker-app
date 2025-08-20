import { NextResponse } from "next/server";
import { createSession } from "@/lib/session";
import { getUserByEmail, validateUser } from "@/lib/users";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password required" }, { status: 400 });
    }

    const user = getUserByEmail(email);
    if (!user || !validateUser(email, password)) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    const token = createSession({ id: user.id, email: user.email });

    const maxAge = 60 * 60 * 24 * 7; // 7 days
    let cookie = `session=${token}; HttpOnly; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
    if (process.env.NODE_ENV === "production") cookie += "; Secure";

    const res = NextResponse.json({ user: { id: user.id, email: user.email } }, { status: 200 });
    res.headers.set("Set-Cookie", cookie);
    return res;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Login error";
    return NextResponse.json({ message }, { status: 500 });
  }
}

