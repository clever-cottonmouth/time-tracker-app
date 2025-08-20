"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import { ProjectForm } from "@/components/ProjectForm";
import { ProjectList } from "@/components/ProjectList";
import { useRouter } from "next/navigation";

export default function Projects() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Projects</h1>
      <ProjectForm />
      <ProjectList />
    </div>
  );
}