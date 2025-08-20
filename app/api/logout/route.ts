import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/);
    const token = match ? match[1] : undefined;
    if (token) deleteSession(token);

    const expired = `session=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict;`;
    const res = NextResponse.json({ ok: true }, { status: 200 });
    res.headers.set("Set-Cookie", expired);
    return res;
  } catch (err: any) {
    return NextResponse.json({ message: err?.message || "Logout error" }, { status: 500 });
  }
}
