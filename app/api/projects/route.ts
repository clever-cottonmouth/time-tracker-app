import { NextResponse } from "next/server";
import { listProjects, createProjectRecord } from "@/lib/projectsStore";
import { getSession } from "@/lib/session";

export async function GET(req: Request) {
  try {
    // require session
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/);
    const token = match ? match[1] : undefined;
    const user = token ? getSession(token) : undefined;
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const url = new URL(req.url);
    const queryUserId = url.searchParams.get("userId");

    const all = listProjects();
    const out = queryUserId ? all.filter((p) => p.members.includes(queryUserId)) : all.filter((p) => p.members.includes(user.id));
    return NextResponse.json(out, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Projects list error";
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/);
    const token = match ? match[1] : undefined;
    const user = token ? getSession(token) : undefined;
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { name, description, members } = body ?? {};
    if (!name) return NextResponse.json({ message: "Name required" }, { status: 400 });

    const mems = Array.isArray(members) && members.length ? members : [user.id];
    const rec = createProjectRecord({ name, description, members: mems });
    return NextResponse.json(rec, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Create project error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
