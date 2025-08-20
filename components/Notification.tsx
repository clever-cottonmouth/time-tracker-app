import { useEffect } from "react";
import toast from "react-hot-toast";
import { Task } from "@/lib/types";

// Example: Pass tasks as prop for reminders
export function Notification({ tasks }: { tasks: Task[] }) {
  useEffect(() => {
    tasks.forEach((task) => {
      if (task.status === "todo") {
        toast("Reminder: Complete " + task.title);
      }
    });
  }, [tasks]);

  return null; // Invisible component
}