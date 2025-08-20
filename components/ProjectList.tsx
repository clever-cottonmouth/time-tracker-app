"use client";

import { useEffect, useState } from "react";
import { getProjects, deleteProject } from "@/lib/projects";
import { Project } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

export function ProjectList() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (user) {
      getProjects(user.uid).then(setProjects);
    }
  }, [user]);

  const handleDelete = async (id: string) => {
    await deleteProject(id);
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.id} className="mb-2">
          {project.name} - Members: {project.members.join(", ")}
          <button onClick={() => handleDelete(project.id)} className="bg-red-500 text-white p-1 ml-2">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}