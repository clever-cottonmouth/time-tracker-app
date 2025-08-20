export type Project = {
  id: string;
  name: string;
  description?: string;
  members: string[]; // user ids / emails
  // ...other fields...
};

export async function createProject(project: Omit<Project, "id">): Promise<Project> {
  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(project),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Create project failed" }));
    throw new Error(err?.message || "Create project failed");
  }
  return (await res.json()) as Project;
}

export async function getProjects(userId?: string): Promise<Project[]> {
  const qs = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  const res = await fetch(`/api/projects${qs}`, { credentials: "include" });
  if (!res.ok) {
    return [];
  }
  return (await res.json()) as Project[];
}

export async function deleteProject(id: string) {
  const res = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Delete failed" }));
    throw new Error(err?.message || "Delete failed");
  }
}