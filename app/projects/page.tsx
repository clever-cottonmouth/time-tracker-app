"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

type Project = {
  id: string;
  name: string;
  description?: string;
  members: string[];
  createdAt?: number;
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 1100,
    margin: "2.5rem auto",
    padding: "1.5rem",
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial",
    color: "#0f1724",
  },
  header: { textAlign: "center", marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 700, margin: 0 },
  subtitle: { color: "#6b7280", marginTop: 6 },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    alignItems: "start",
  },
  card: {
    background: "linear-gradient(180deg, rgba(255,255,255,0.95), #ffffff)",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 12px 30px rgba(16,24,40,0.08)",
  },
  formGroup: { marginBottom: 12, display: "flex", flexDirection: "column", gap: 6 },
  label: { fontSize: 13, color: "#374151", fontWeight: 600 },
  input: {
    height: 42,
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid rgba(16,24,40,0.06)",
    fontSize: 14,
  },
  textarea: {
    minHeight: 90,
    padding: 12,
    borderRadius: 10,
    border: "1px solid rgba(16,24,40,0.06)",
    fontSize: 14,
    resize: "vertical",
  },
  actions: { display: "flex", gap: 10, marginTop: 8, alignItems: "center" },
  btnPrimary: {
    background: "linear-gradient(90deg,#2563eb,#1e40af)",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  btnGhost: {
    background: "transparent",
    border: "1px solid rgba(16,24,40,0.06)",
    padding: "9px 12px",
    borderRadius: 10,
    cursor: "pointer",
  },
  projectsHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  projectList: { display: "flex", flexDirection: "column", gap: 10 },
  projectItem: {
    padding: 14,
    borderRadius: 10,
    background: "linear-gradient(180deg, #fff, #fbfdff)",
    boxShadow: "0 8px 20px rgba(16,24,40,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  projectTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  projectTitle: { fontSize: 16, fontWeight: 700, margin: 0 },
  projectMeta: { color: "#6b7280", fontSize: 13 },
  memberBadge: {
    display: "inline-block",
    padding: "4px 8px",
    background: "rgba(6,182,212,0.08)",
    color: "#036166",
    borderRadius: 999,
    fontSize: 12,
    marginRight: 6,
  },
  empty: { textAlign: "center", color: "#6b7280", padding: 28 },
  responsiveSingle: { gridTemplateColumns: "1fr" },
};

export default function ProjectsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [membersText, setMembersText] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  // Load projects from localStorage on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingProjects(true);
      try {
        // Retrieve projects from localStorage
        const storedProjects = localStorage.getItem("projects");
        const projectList: Project[] = storedProjects ? JSON.parse(storedProjects) : [];
        if (!mounted) return;
        setProjects(Array.isArray(projectList) ? projectList : []);
      } catch (err: any) {
        toast.error(err?.message || "Failed to load projects");
      } finally {
        if (mounted) setLoadingProjects(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Project name is required");
      return;
    }
    setCreating(true);
    try {
      const members = membersText
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean);
      const newProject: Project = {
        id: crypto.randomUUID(), // Generate unique ID
        name: name.trim(),
        description: description.trim(),
        members: members.length ? members : [user?.id ?? ""],
        createdAt: Date.now(),
      };
      // Update projects in localStorage
      const storedProjects = localStorage.getItem("projects");
      const projectList: Project[] = storedProjects ? JSON.parse(storedProjects) : [];
      const updatedProjects = [newProject, ...projectList];
      localStorage.setItem("projects", JSON.stringify(updatedProjects));
      // Update state
      setProjects(updatedProjects);
      setName("");
      setDescription("");
      setMembersText("");
      toast.success("Project created");
    } catch (err: any) {
      toast.error(err?.message || "Create project failed");
    } finally {
      setCreating(false);
    }
  }

  // Responsive inline adjustment
  const gridStyle = { ...styles.grid } as React.CSSProperties;
  if (typeof window !== "undefined" && window.innerWidth < 720) {
    Object.assign(gridStyle, styles.responsiveSingle);
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Task / Project Management</h1>
        <p style={styles.subtitle}>
          Create, assign, and view projects — track work with your team.
        </p>
      </header>

      <div style={gridStyle}>
        <section style={styles.card}>
          <h2 style={{ marginTop: 0, marginBottom: 12 }}>Create project</h2>
          <form onSubmit={handleCreate} aria-label="Create project form">
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                style={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project name"
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                style={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description (optional)"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>
                Members (comma-separated emails/ids)
              </label>
              <input
                style={styles.input}
                value={membersText}
                onChange={(e) => setMembersText(e.target.value)}
                placeholder="alice@example.com, bob@example.com"
              />
              <div
                style={{
                  marginTop: 6,
                  color: "#6b7280",
                  fontSize: 12,
                }}
              >
                If left empty, you will be added as the only member.
              </div>
            </div>

            <div style={styles.actions}>
              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={creating}
              >
                {creating ? "Creating…" : "Create Project"}
              </button>
              <button
                type="button"
                style={styles.btnGhost}
                onClick={() => {
                  setName("");
                  setDescription("");
                  setMembersText("");
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </section>

        <section style={styles.card}>
          <div style={styles.projectsHeader}>
            <div>
              <h3 style={{ margin: 0, fontSize: 18 }}>Your projects</h3>
              <div style={{ color: "#6b7280", fontSize: 13 }}>
                Projects you belong to
              </div>
            </div>
            <div style={{ color: "#6b7280", fontSize: 13 }}>
              {loadingProjects
                ? "Loading…"
                : `${projects.length} project${
                    projects.length !== 1 ? "s" : ""
                  }`}
            </div>
          </div>

          <div style={styles.projectList}>
            {loadingProjects ? (
              <div style={styles.empty}>Loading projects…</div>
            ) : projects.length === 0 ? (
              <div style={styles.empty}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>
                  No projects found.
                </div>
                <div style={{ color: "#6b7280" }}>
                  Create your first project using the form on the left.
                </div>
              </div>
            ) : (
              projects.map((p) => (
                <article
                  key={p.id}
                  style={styles.projectItem}
                  aria-labelledby={`proj-${p.id}`}
                >
                  <div style={styles.projectTop}>
                    <h4 id={`proj-${p.id}`} style={styles.projectTitle}>
                      {p.name}
                    </h4>
                    <div style={styles.projectMeta}>
                      {p.members?.length ?? 0} member
                      {p.members?.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <p style={{ margin: 0, color: "#374151" }}>
                    {p.description ?? "No description"}
                  </p>
                  <div style={{ marginTop: 10 }}>
                    {(p.members || [])
                      .slice(0, 6)
                      .map((m: string) => (
                        <span key={m} style={styles.memberBadge}>
                          {m}
                        </span>
                      ))}
                    {(p.members || []).length > 6 && (
                      <span style={{ color: "#6b7280", fontSize: 12 }}>
                        +{(p.members || []).length - 6} more
                      </span>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}