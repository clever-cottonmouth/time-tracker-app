import { NextResponse } from "next/server";
import { getProject, deleteProjectRecord } from "@/lib/projectsStore";
import { getSession } from "@/lib/session";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/);
    const token = match ? match[1] : undefined;
    const user = token ? getSession(token) : undefined;
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const id = params.id;
    const project = getProject(id);
    if (!project) return NextResponse.json({ message: "Not found" }, { status: 404 });

    if (!project.members.includes(user.id)) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    deleteProjectRecord(id);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Delete project error";
    return NextResponse.json({ message }, { status: 500 });
  }
}
