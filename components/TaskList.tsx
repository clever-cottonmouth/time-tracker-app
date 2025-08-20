"use client";

import { useEffect, useState } from "react";
import { getTasks, updateTask, deleteTask } from "@/lib/tasks";
import { Task } from "@/lib/types";
import { Timer } from "./Timer";
import { useAuth } from "@/contexts/AuthContext";
import { Notification } from "./Notification";

export function TaskList() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (user) {
      getTasks(user.uid).then(setTasks);
    }
  }, [user]);

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div>
      <Notification tasks={tasks} />
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="mb-2">
            {task.title} - {task.status} - Hours: {(task.loggedTime / 3600).toFixed(2)}
            <Timer taskId={task.id} onUpdate={(time) => updateTask(task.id, { loggedTime: time })} />
            <button onClick={() => handleDelete(task.id)} className="bg-red-500 text-white p-1 ml-2">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}