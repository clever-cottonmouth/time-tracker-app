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

type TimeEntry = {
  id: string;
  projectId: string;
  userId: string;
  description: string;
  hours: number;
  startTime?: number;
  endTime?: number;
  createdAt: number;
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
  card: {
    background: "linear-gradient(180deg, rgba(255,255,255,0.95), #ffffff)",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 12px 30px rgba(16,24,40,0.08)",
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 12,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 13,
    color: "#374151",
    fontWeight: 600,
  },
  select: {
    height: 42,
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid rgba(16,24,40,0.06)",
    fontSize: 14,
    background: "#fff",
  },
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
  actions: {
    display: "flex",
    gap: 10,
    marginTop: 8,
    alignItems: "center",
  },
  btnPrimary: {
    background: "linear-gradient(90deg, #2563eb, #1e40af)",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  btnDanger: {
    background: "linear-gradient(90deg, #ef4444, #b91c1c)",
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
  timeList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  timeItem: {
    padding: 14,
    borderRadius: 10,
    background: "linear-gradient(180deg, #fff, #fbfdff)",
    boxShadow: "0 8px 20px rgba(16,24,40,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  timeTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeTitle: {
    fontSize: 16,
    fontWeight: 700,
    margin: 0,
  },
  timeMeta: {
    color: "#6b7280",
    fontSize: 13,
  },
  timeDesc: {
    margin: 0,
    color: "#374151",
    fontSize: 14,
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

export default function TimePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [timerActive, setTimerActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  // Redirect if not authenticated
  useEffect(() => {
    console.log("TimePage - Redirect check - User:", user, "Loading:", loading);
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  // Load projects and time entries from localStorage
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingData(true);
      try {
        // Load projects
        const storedProjects = localStorage.getItem("projects");
        console.log("TimePage - Stored projects:", storedProjects);
        const projectList: Project[] = storedProjects ? JSON.parse(storedProjects) : [];
        console.log("TimePage - Parsed project list:", projectList);
        console.log("TimePage - Current user:", { id: user?.id, email: user?.email });
        if (!mounted) return;
        const userProjects = Array.isArray(projectList)
          ? projectList.filter((p) =>
              p.members.includes(user?.id ?? "") || p.members.includes(user?.email ?? "")
            )
          : [];
        console.log("TimePage - Filtered projects:", userProjects);
        setProjects(userProjects);
        // Fallback for debugging
        if (userProjects.length === 0 && projectList.length > 0 && user) {
          console.warn("TimePage - No projects match user. Showing all projects for debugging.");
          setProjects(projectList);
        }

        // Load time entries
        const storedTimeEntries = localStorage.getItem("timeEntries");
        console.log("TimePage - Stored time entries:", storedTimeEntries);
        const timeEntryList: TimeEntry[] = storedTimeEntries ? JSON.parse(storedTimeEntries) : [];
        const userTimeEntries = Array.isArray(timeEntryList)
          ? timeEntryList.filter((t) =>
              t.userId === (user?.id ?? "") || t.userId === (user?.email ?? "")
            )
          : [];
        console.log("TimePage - Filtered time entries:", userTimeEntries);
        setTimeEntries(userTimeEntries);

        // Set default project if available
        if (userProjects.length > 0 && !selectedProject) {
          setSelectedProject(userProjects[0].id);
        }
      } catch (err: any) {
        console.error("TimePage - Error loading data:", err);
        if (!mounted) return;
        setProjects([]);
        setTimeEntries([]);
        toast.error(err?.message || "Failed to load data");
      } finally {
        if (mounted) setLoadingData(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user, selectedProject]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && startTime) {
      interval = setInterval(() => {
        setCurrentTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, startTime]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  const handleStartStopTimer = () => {
    if (!user?.id && !user?.email) {
      toast.error("User not authenticated. Please log in again.");
      router.push("/login");
      return;
    }
    if (!selectedProject) {
      toast.error("Please select a project");
      return;
    }
    if (!description.trim()) {
      toast.error("Please enter a task description");
      return;
    }
    if (timerActive) {
      // Stop timer
      const hours = (Date.now() - (startTime || 0)) / 3600000; // Convert ms to hours
      const newEntry: TimeEntry = {
        id: crypto.randomUUID(),
        projectId: selectedProject,
        userId: user?.email || user?.id || "",
        description: description.trim(),
        hours,
        startTime,
        endTime: Date.now(),
        createdAt: Date.now(),
      };
      const storedTimeEntries = localStorage.getItem("timeEntries");
      const timeEntryList: TimeEntry[] = storedTimeEntries ? JSON.parse(storedTimeEntries) : [];
      const updatedTimeEntries = [newEntry, ...timeEntryList];
      localStorage.setItem("timeEntries", JSON.stringify(updatedTimeEntries));
      setTimeEntries(updatedTimeEntries);
      setTimerActive(false);
      setStartTime(null);
      setCurrentTime(0);
      setDescription("");
      toast.success("Timer stopped and time logged");
    } else {
      // Start timer
      setStartTime(Date.now());
      setTimerActive(true);
      toast.success("Timer started");
    }
  };

  const handleManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id && !user?.email) {
      toast.error("User not authenticated. Please log in again.");
      router.push("/login");
      return;
    }
    if (!selectedProject) {
      toast.error("Please select a project");
      return;
    }
    if (!description.trim()) {
      toast.error("Please enter a task description");
      return;
    }
    const hoursNum = parseFloat(hours);
    if (isNaN(hoursNum) || hoursNum <= 0) {
      toast.error("Please enter valid hours (e.g., 1.5)");
      return;
    }
    const newEntry: TimeEntry = {
      id: crypto.randomUUID(),
      projectId: selectedProject,
      userId: user?.email || user?.id || "",
      description: description.trim(),
      hours: hoursNum,
      createdAt: Date.now(),
    };
    const storedTimeEntries = localStorage.getItem("timeEntries");
    const timeEntryList: TimeEntry[] = storedTimeEntries ? JSON.parse(storedTimeEntries) : [];
    const updatedTimeEntries = [newEntry, ...timeEntryList];
    localStorage.setItem("timeEntries", JSON.stringify(updatedTimeEntries));
    setTimeEntries(updatedTimeEntries);
    setDescription("");
    setHours("");
    toast.success("Time entry added");
  };

  return (
    <main style={styles.page}>
      <div>
        <header style={styles.header}>
          <h1 style={styles.title}>Time Logging</h1>
          <p style={styles.subtitle}>Track time spent on tasks with a timer or manual entry.</p>
          {user && (
            <div style={styles.userInfo}>
              Logged in as: <strong>{user.email || user.id || "Unknown User"}</strong>
            </div>
          )}
        </header>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Log Time</h2>
          <form onSubmit={handleManualEntry} aria-label="Time logging form">
            <div style={styles.formGroup}>
              <label style={styles.label}>Project</label>
              <select
                style={styles.select}
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                disabled={loadingData || projects.length === 0}
              >
                {projects.length === 0 ? (
                  <option value="">No projects available</option>
                ) : (
                  <>
                    <option value="">Select a project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Task Description</label>
              <textarea
                style={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task (e.g., Implemented login UI)"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Hours (for manual entry)</label>
              <input
                style={styles.input}
                type="number"
                step="0.1"
                min="0"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g., 1.5"
                disabled={timerActive}
              />
            </div>

            <div style={styles.actions}>
              <button
                type="button"
                style={timerActive ? styles.btnDanger : styles.btnPrimary}
                onClick={handleStartStopTimer}
                disabled={!selectedProject || loadingData}
              >
                {timerActive ? `Stop Timer (${formatTime(currentTime)})` : "Start Timer"}
              </button>
              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={timerActive || loadingData}
              >
                Log Manual Entry
              </button>
              <button
                type="button"
                style={styles.btnGhost}
                onClick={() => {
                  setDescription("");
                  setHours("");
                  if (timerActive) {
                    setTimerActive(false);
                    setStartTime(null);
                    setCurrentTime(0);
                  }
                }}
              >
                Reset
              </button>
            </div>
          </form>
        </section>

        <section style={styles.card}>
          <h2 style={styles.sectionTitle}>Time Entries</h2>
          {loadingData ? (
            <div style={styles.empty}>Loading time entries…</div>
          ) : timeEntries.length === 0 ? (
            <div style={styles.empty}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>
                No time entries found.
              </div>
              <div style={{ color: "#6b7280" }}>
                Start a timer or log hours manually to track time.
              </div>
            </div>
          ) : (
            <div style={styles.timeList}>
              {timeEntries.map((entry) => {
                const project = projects.find((p) => p.id === entry.projectId);
                return (
                  <div
                    key={entry.id}
                    style={styles.timeItem}
                    aria-labelledby={`entry-${entry.id}`}
                  >
                    <div style={styles.timeTop}>
                      <h4 id={`entry-${entry.id}`} style={styles.timeTitle}>
                        {project?.name || "Unknown Project"}
                      </h4>
                      <div style={styles.timeMeta}>
                        {entry.hours.toFixed(2)} hours
                      </div>
                    </div>
                    <p style={styles.timeDesc}>{entry.description}</p>
                    <div style={styles.timeMeta}>
                      Logged on {new Date(entry.createdAt).toLocaleString()}
                      {entry.startTime && entry.endTime && (
                        <>
                          {" (Timer: "}
                          {new Date(entry.startTime).toLocaleTimeString()} -{" "}
                          {new Date(entry.endTime).toLocaleTimeString()})
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}