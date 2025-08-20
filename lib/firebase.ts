import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCKrmMYicrxqARUbBFiCu9aeTIN2L_Db0M",
  authDomain: "time-tracker-1cec0.firebaseapp.com",
  projectId: "time-tracker-1cec0",
  storageBucket: "time-tracker-1cec0.firebasestorage.app",
  messagingSenderId: "1065622860385",
  appId: "1:1065622860385:web:35c9873ec94b73af0eb020",
  measurementId: "G-X3L7M3KCDC"
};

const app = initializeApp(firebaseConfig);

// Client-only lazy initializers. These functions are safe to import on server
// because they don't call browser-only APIs until invoked on the client.
let _auth: ReturnType<typeof import("firebase/auth").getAuth> | undefined;
let _db: ReturnType<typeof import("firebase/firestore").getFirestore> | undefined;

export async function getAuthClient() {
  if (typeof window === "undefined") return undefined;
  try {
    const mod = await import("firebase/auth");
    return mod.getAuth(app);
  } catch (err) {
    console.warn("Failed to load firebase/auth:", err);
    return undefined;
  }
}

export async function getDbClient() {
  if (typeof window === "undefined") return undefined;
  try {
    const mod = await import("firebase/firestore");
    return mod.getFirestore(app);
  } catch (err) {
    console.warn("Failed to load firebase/firestore:", err);
    return undefined;
  }
}

export async function initAnalytics() {
  if (typeof window === "undefined") return undefined;
  try {
    const { getAnalytics } = await import("firebase/analytics");
    return getAnalytics(app);
  } catch (err) {
    console.warn("Firebase analytics init failed:", err);
    return undefined;
  }
}