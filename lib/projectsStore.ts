export type ProjectRecord = {
  id: string;
  name: string;
  description?: string;
  members: string[];
  createdAt: number;
};

const globalAny: any = globalThis as any;
if (!globalAny.__projects) {
  globalAny.__projects = new Map<string, ProjectRecord>();
}
const projects: Map<string, ProjectRecord> = globalAny.__projects;

export function listProjects() {
  return Array.from(projects.values());
}

export function getProject(id: string) {
  return projects.get(id);
}

export function createProjectRecord(data: Omit<ProjectRecord, "id" | "createdAt"> & { id?: string }) {
  const id = data.id ?? (typeof crypto?.randomUUID === "function" ? crypto.randomUUID() : String(Date.now()) + Math.random());
  const rec: ProjectRecord = {
    id,
    name: data.name,
    description: data.description,
    members: data.members ?? [],
    createdAt: Date.now(),
  };
  projects.set(id, rec);
  return rec;
}

export function deleteProjectRecord(id: string) {
  return projects.delete(id);
}
