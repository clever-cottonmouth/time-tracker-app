"use client";

import { useState } from "react";
import { createTask } from "@/lib/tasks";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

export function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [projectId, setProjectId] = useState("");
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      await createTask({
        title,
        description,
        assignedTo: assignedTo || user.uid,
        projectId,
        status: "todo",
        loggedTime: 0,
      });
      toast.success("Task created");
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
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
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
        placeholder="Assigned To (User ID)"
        className="border p-2 mr-2"
      />
      <input
        type="text"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
        placeholder="Project ID"
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-green-500 text-white p-2">
        Create Task
      </button>
    </form>
  );
}