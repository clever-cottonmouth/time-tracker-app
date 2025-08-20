import { db } from "./firebase";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where } from "firebase/firestore";
import { Task } from "./types";

export async function createTask(task: Omit<Task, "id">): Promise<Task> {
  const docRef = await addDoc(collection(db, "tasks"), task);
  return { id: docRef.id, ...task };
}

export async function getTasks(userId: string): Promise<Task[]> {
  const q = query(collection(db, "tasks"), where("assignedTo", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Task));
}

export async function updateTask(id: string, updates: Partial<Task>) {
  const ref = doc(db, "tasks", id);
  await updateDoc(ref, updates);
}

export async function deleteTask(id: string) {
  const ref = doc(db, "tasks", id);
  await deleteDoc(ref);
}