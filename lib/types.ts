export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  projectId: string;
  status: "todo" | "in-progress" | "done";
  loggedTime: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  members: string[];
}