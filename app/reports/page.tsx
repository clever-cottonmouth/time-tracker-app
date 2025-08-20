"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { getTasks } from "@/lib/tasks";
import { Task } from "@/lib/types";
import Papa from "papaparse";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useRouter } from "next/navigation";

export default function Reports() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      getTasks(user.uid).then(setTasks);
    }
  }, [user, loading, router]);

  if (loading || !user) return <p>Loading...</p>;

  const exportCSV = () => {
    const data = tasks.map((t) => ({ title: t.title, hours: (t.loggedTime || 0) / 3600 }));
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "report.csv";
    link.click();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    autoTable(doc, {
      head: [["Task", "Hours"]],
      body: tasks.map((t) => [t.title, ((t.loggedTime || 0) / 3600).toFixed(2)]),
    });
    doc.save("report.pdf");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Reports</h1>
      <button onClick={exportCSV} className="bg-blue-500 text-white p-2 mr-2">
        Export CSV
      </button>
      <button onClick={exportPDF} className="bg-green-500 text-white p-2">
        Export PDF
      </button>
    </div>
  );
}