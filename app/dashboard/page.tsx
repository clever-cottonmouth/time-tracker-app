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

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingProjects(true);
      try {
        const res = await fetch("/api/projects", { credentials: "include" });
        if (!mounted) return;
        if (res.ok) {
          const data = await res.json();
          setProjects(Array.isArray(data) ? data : []);
        } else {
          setProjects([]);
          const err = await res.json().catch(() => ({ message: "Failed to load projects" }));
          toast.error(err?.message || "Failed to load projects");
        }
      } catch (err: any) {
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
  }, []);

  // Simple summaries (replace with server-side reports when available)
  const totalProjects = projects.length;
  const uniqueMembers = Array.from(new Set(projects.flatMap((p) => p.members || []))).length;

  return (
    <main className="container-app">
      <div className="py-4">
        <h1 className="h3 mb-3">Dashboard / Reports</h1>
        <p className="text-muted">Summary of your workspace. Replace with detailed reports when available.</p>

        <div className="row g-3 mb-4">
          <div className="col-sm-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Projects</h5>
                <p className="card-text display-6">{loadingProjects ? "…" : totalProjects}</p>
                <Link href="/projects" className="btn btn-sm btn-outline-primary">
                  Manage Projects
                </Link>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Members</h5>
                <p className="card-text display-6">{loadingProjects ? "…" : uniqueMembers}</p>
                <Link href="/projects" className="btn btn-sm btn-outline-secondary">
                  View Members
                </Link>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Time Reports</h5>
                <p className="card-text">Use Time Logging to start timers or add manual entries</p>
                <Link href="/time" className="btn btn-sm btn-outline-success">
                  Go to Time Logging
                </Link>
              </div>
            </div>
          </div>
        </div>

        <section>
          <h2 className="h5 mb-3">Project list</h2>
          {loadingProjects ? (
            <div>Loading projects…</div>
          ) : projects.length === 0 ? (
            <div className="text-muted">No projects found.</div>
          ) : (
            <div className="list-group">
              {projects.map((p) => (
                <div key={p.id} className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">{p.name}</h5>
                    <small className="text-muted">{p.members?.length ?? 0} members</small>
                  </div>
                  <p className="mb-1 text-truncate">{p.description ?? "No description"}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}