"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "48px 20px",
    background:
      "linear-gradient(180deg, rgba(246,248,255,1) 0%, rgba(238,247,255,1) 100%)",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#0f1724",
  },
  container: {
    width: "100%",
    maxWidth: 1000,
    borderRadius: 16,
    padding: 28,
    background: "linear-gradient(180deg, rgba(255,255,255,0.92), #ffffff)",
    boxShadow: "0 20px 50px rgba(16,24,40,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  hero: { textAlign: "center", padding: "12px 8px" },
  title: { fontSize: 36, fontWeight: 800, margin: 0, letterSpacing: "-0.01em" },
  lead: { marginTop: 8, color: "#6b7280", fontSize: 16 },
  actionsWrap: {
    display: "flex",
    gap: 16,
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 8,
  },
  actionCard: {
    minWidth: 220,
    maxWidth: 320,
    flex: "1 1 220px",
    padding: 18,
    borderRadius: 12,
    background: "linear-gradient(180deg, rgba(255,255,255,0.8), rgba(250,250,255,1))",
    boxShadow: "0 10px 30px rgba(16,24,40,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    alignItems: "flex-start",
    textDecoration: "none",
    color: "inherit",
    transition: "transform .14s ease, box-shadow .14s ease",
  },
  actionCardHover: { transform: "translateY(-6px)", boxShadow: "0 22px 48px rgba(16,24,40,0.10)" },
  actionTitle: { fontSize: 16, fontWeight: 700, margin: 0 },
  actionDesc: { color: "#475569", fontSize: 13, margin: 0 },
  actionButton: {
    marginTop: 8,
    alignSelf: "stretch",
    textAlign: "center",
    padding: "10px 12px",
    borderRadius: 10,
    background: "linear-gradient(90deg,#2563eb,#1e3a8a)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
  },
  smallNote: { textAlign: "center", color: "#94a3b8", fontSize: 13 },
};

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  if (loading) return <p>Loading...</p>;

  return (
    <main style={styles.page}>
      <section style={styles.container}>
        <header style={styles.hero}>
          <h1 style={styles.title}>Welcome to Time Tracker</h1>
          <p style={styles.lead}>Track time, manage tasks and generate reports.</p>
        </header>

        <div style={styles.actionsWrap}>
          <Link
            href="/projects"
            style={styles.actionCard as any}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <h3 style={styles.actionTitle}>Task / Project Management</h3>
            <p style={styles.actionDesc}>Create, assign, and view tasks/projects.</p>
            <button style={styles.actionButton}>Manage Projects</button>
          </Link>

          <Link
            href="/time"
            style={styles.actionCard as any}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <h3 style={styles.actionTitle}>Time Logging</h3>
            <p style={styles.actionDesc}>Start/Stop timer or enter hours manually for tasks.</p>
            <button style={{ ...styles.actionButton, background: "linear-gradient(90deg,#10b981,#047857)" }}>
              Start Logging
            </button>
          </Link>

          <Link
            href="/dashboard"
            style={styles.actionCard as any}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <h3 style={styles.actionTitle}>Dashboard / Reports</h3>
            <p style={styles.actionDesc}>Show summary of hours by user, project and date.</p>
            <button style={{ ...styles.actionButton, background: "linear-gradient(90deg,#06b6d4,#0f766e)" }}>
              View Reports
            </button>
          </Link>
        </div>

        <div style={styles.smallNote}>Quick links to get you started — create your first project or start logging time.</div>
      </section>
    </main>
  );
}