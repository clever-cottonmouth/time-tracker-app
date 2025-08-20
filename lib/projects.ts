import { db } from "./firebase";
import { collection, addDoc, getDocs, doc, deleteDoc, query, where } from "firebase/firestore";
import { Project } from "./types";

export async function createProject(project: Omit<Project, "id">): Promise<Project> {
  const docRef = await addDoc(collection(db, "projects"), project);
  return { id: docRef.id, ...project };
}

export async function getProjects(userId: string): Promise<Project[]> {
  const q = query(collection(db, "projects"), where("members", "array-contains", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Project));
}

export async function deleteProject(id: string) {
  const ref = doc(db, "projects", id);
  await deleteDoc(ref);
}