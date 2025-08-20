"use client";

import { useState } from "react";
import { createProject } from "@/lib/projects";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

export function ProjectForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [members, setMembers] = useState("");
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      await createProject({
        name,
        description,
        members: members.split(",").map((m) => m.trim()),
      });
      toast.success("Project created");
      setName("");
      setDescription("");
      setMembers("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="border p-2 mr-2"
        required
      />
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="border p-2 mr-2"
      />
      <input
        type="text"
        value={members}
        onChange={(e) => setMembers(e.target.value)}
        placeholder="Members (comma-separated User IDs)"
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-green-500 text-white p-2">
        Create Project
      </button>
    </form>
  );
}