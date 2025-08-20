"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
    minHeight: "100vh",
    maxWidth: 1100,
    margin: "2.5rem auto",
    padding: "1.5rem",
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial",
    color: "#0f1724",
    background:
      "linear-gradient(180deg, rgba(246,248,255,1) 0%, rgba(238,247,255,1) 100%)",
  },
  header: {
    textAlign: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 800,
    margin: 0,
    letterSpacing: "-0.01em",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 16,
    marginTop: 8,
  },
  userInfo: {
    marginBottom: 24,
    textAlign: "center",
    fontSize: 14,
    color: "#374151",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 16,
    marginBottom: 24,
  },
  card: {
    background: "linear-gradient(180deg, rgba(255,255,255,0.95), #ffffff)",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 12px 30px rgba(16,24,40,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 700,
    margin: 0,
  },
  cardText: {
    fontSize: 32,
    fontWeight: 600,
    margin: 0,
    color: "#1f2937",
  },
  cardLink: {
    padding: "8px 12px",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    textAlign: "center",
    textDecoration: "none",
    transition: "background 0.2s ease",
  },
  cardLinkPrimary: {
    background: "linear-gradient(90deg, #2563eb, #1e40af)",
    color: "#fff",
    border: "none",
  },
  cardLinkSecondary: {
    background: "transparent",
    border: "1px solid rgba(16,24,40,0.06)",
    color: "#374151",
  },
  cardLinkSuccess: {
    background: "linear-gradient(90deg, #10b981, #047857)",
    color: "#fff",
    border: "none",
  },
  projectList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  projectItem: {
    padding: 14,
    borderRadius: 10,
    background: "linear-gradient(180deg, #fff, #fbfdff)",
    boxShadow: "0 8px 20px rgba(16,24,40,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  projectTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: 700,
    margin: 0,
  },
  projectMeta: {
    color: "#6b7280",
    fontSize: 13,
  },
  projectDesc: {
    margin: 0,
    color: "#374151",
    fontSize: 14,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  empty: {
    textAlign: "center",
    color: "#6b7280",
    padding: 28,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    margin: 0,
    marginBottom: 12,
  },
};

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  useEffect(() => {
    console.log("DashboardPage - Redirect check - User:", user, "Loading:", loading);
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  // Load projects from localStorage
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingProjects(true);
      try {
        const storedProjects = localStorage.getItem("projects");
        console.log("DashboardPage - Stored projects:", storedProjects);
        const projectList: Project[] = storedProjects ? JSON.parse(storedProjects) : [];
        console.log("DashboardPage - Parsed project list:", projectList);
        console.log("DashboardPage - Current user:", { id: user?.id, email: user?.email });
        if (!mounted) return;
        // Filter projects where the user is a member (check both id and email)
        const userProjects = Array.isArray(projectList)
          ? projectList.filter((p) => {
              const includesUser =
                p.members.includes(user?.id ?? "") ||
                p.members.includes(user?.email ?? "");
              console.log(`DashboardPage - Project ${p.name} members:`, p.members, "Includes user:", includesUser);
              return includesUser;
            })
          : [];
        console.log("DashboardPage - Filtered projects:", userProjects);
        setProjects(userProjects);
        // Fallback for debugging
        if (userProjects.length === 0 && projectList.length > 0) {
          console.warn("No projects match user. Showing all projects for debugging.");
          setProjects(projectList);
        }
      } catch (err: any) {
        console.error("DashboardPage - Error loading projects:", err);
        if (!mounted) return;
        setProjects([]);
        toast.error(err?.message || "Failed to load projects");
      } finally {
        if (mounted) setLoadingProjects(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  // Calculate summaries
  const totalProjects = projects.length;
  const uniqueMembers = Array.from(new Set(projects.flatMap((p) => p.members || []))).length;

  return (
    <main style={styles.page}>
      <div>
        <header style={styles.header}>
          <h1 style={styles.title}>Dashboard / Reports</h1>
          <p style={styles.subtitle}>Summary of your workspace.</p>
          {user && (
            <div style={styles.userInfo}>
              Logged in as: <strong>{user.email || user.id || "Unknown User"}</strong>
            </div>
          )}
        </header>

        <div style={styles.grid}>
          <div style={styles.card}>
            <h5 style={styles.cardTitle}>Projects</h5>
            <p style={styles.cardText}>{loadingProjects ? "…" : totalProjects}</p>
            <Link
              href="/projects"
              style={{ ...styles.cardLink, ...styles.cardLinkPrimary }}
            >
              Manage Projects
            </Link>
          </div>

          <div style={styles.card}>
            <h5 style={styles.cardTitle}>Members</h5>
            <p style={styles.cardText}>{loadingProjects ? "…" : uniqueMembers}</p>
            <Link
              href="/projects"
              style={{ ...styles.cardLink, ...styles.cardLinkSecondary }}
            >
              View Members
            </Link>
          </div>

          <div style={styles.card}>
            <h5 style={styles.cardTitle}>Time Reports</h5>
            <p style={{ ...styles.cardText, fontSize: 14 }}>
              Use Time Logging to start timers or add manual entries
            </p>
            <Link
              href="/time"
              style={{ ...styles.cardLink, ...styles.cardLinkSuccess }}
            >
              Go to Time Logging
            </Link>
          </div>
        </div>

        <section>
          <h2 style={styles.sectionTitle}>Project List</h2>
          {loadingProjects ? (
            <div style={styles.empty}>Loading projects…</div>
          ) : projects.length === 0 ? (
            <div style={styles.empty}>No projects found.</div>
          ) : (
            <div style={styles.projectList}>
              {projects.map((p) => (
                <div key={p.id} style={styles.projectItem} aria-labelledby={`proj-${p.id}`}>
                  <div style={styles.projectTop}>
                    <h5 id={`proj-${p.id}`} style={styles.projectTitle}>
                      {p.name}
                    </h5>
                    <div style={styles.projectMeta}>
                      {p.members?.length ?? 0} member{p.members?.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <p style={styles.projectDesc}>{p.description ?? "No description"}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}