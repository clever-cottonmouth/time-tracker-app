"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTasks } from "@/lib/tasks";
import { getProjects } from "@/lib/projects";
import { Task, Project } from "@/lib/types";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { format } from "date-fns";
import toast from "react-hot-toast";
import { onSnapshot, query, collection, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [teamActivity, setTeamActivity] = useState<Task[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      const fetchData = async () => {
        const userTasks = await getTasks(user.uid);
        setTasks(userTasks);
        const userProjects = await getProjects(user.uid);
        setProjects(userProjects);
      };
      fetchData();

      // Real-time team view
      const q = query(collection(db, "tasks"), where("status", "==", "in-progress"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const activity: Task[] = [];
        snapshot.forEach((doc) => activity.push({ id: doc.id, ...doc.data() } as Task));
        setTeamActivity(activity);
      });
      return unsubscribe;
    }
  }, [user]);

  if (loading || !user) return <p>Loading...</p>;

  // Summary calculations
  const totalHours = tasks.reduce((acc, task) => acc + (task.loggedTime || 0) / 3600, 0);

  // Chart data (example: hours per day)
  const chartData = {
    labels: tasks.map((t) => format(new Date(), "MMM d")), // Simplified
    datasets: [
      {
        label: "Hours Logged",
        data: tasks.map((t) => (t.loggedTime || 0) / 3600),
        backgroundColor: "rgba(75,192,192,0.4)",
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p>Total Hours: {totalHours.toFixed(2)}</p>
      <Bar data={chartData} />
      <h2 className="text-2xl mt-4">Team Activity (Real-time)</h2>
      <ul>
        {teamActivity.map((task) => (
          <li key={task.id}>{task.title} - Assigned to {task.assignedTo}</li>
        ))}
      </ul>
    </div>
  );
}