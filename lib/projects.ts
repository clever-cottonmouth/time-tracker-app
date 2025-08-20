import { getDbClient } from "./firebase";
import { Project } from "./types";

export async function createProject(project: Omit<Project, "id">): Promise<Project> {
  const db = await getDbClient();
  if (!db) throw new Error("Firestore client not available (client-only).");
  const { collection, addDoc } = await import("firebase/firestore");
  const docRef = await addDoc(collection(db, "projects"), project);
  return { id: docRef.id, ...project };
}

export async function getProjects(userId: string): Promise<Project[]> {
  const db = await getDbClient();
  if (!db) return [];
  const { collection, query, where, getDocs } = await import("firebase/firestore");
  const q = query(collection(db, "projects"), where("members", "array-contains", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
}

export async function deleteProject(id: string) {
  const db = await getDbClient();
  if (!db) throw new Error("Firestore client not available (client-only).");
  const { doc, deleteDoc } = await import("firebase/firestore");
  const ref = doc(db, "projects", id);
  await deleteDoc(ref);
}