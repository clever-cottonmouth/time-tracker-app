import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/);
    const token = match ? match[1] : undefined;
    const user = token ? getSession(token) : undefined;
    return NextResponse.json({ user: user ?? null }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ user: null }, { status: 500 });
  }
}
