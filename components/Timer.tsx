"use client";

import { useState, useEffect } from "react";
import { updateTask } from "@/lib/tasks";

export function Timer({ taskId }: { taskId: string }) {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => setTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const startStop = async () => {
    setIsRunning(!isRunning);
    if (isRunning) {
      await updateTask(taskId, { loggedTime: time });
      setTime(0);
    }
  };

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return (
    <div className="inline-flex items-center ml-2">
      <button onClick={startStop} className="bg-yellow-500 text-white p-1 mr-2">
        {isRunning ? "Stop" : "Start"}
      </button>
      <span>{hours}:{minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}</span>
    </div>
  );
}