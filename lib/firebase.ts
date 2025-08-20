import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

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
export const auth = getAuth(app);
export const db = getFirestore(app);

// Client-only analytics initializer. Import and initialize analytics dynamically
// to avoid running client-only code during server/Turbopack build.
export async function initAnalytics() {
  if (typeof window === "undefined") return undefined;
  try {
    const { getAnalytics } = await import("firebase/analytics");
    return getAnalytics(app);
  } catch (err) {
    // Initialization failed (e.g., blocked or unsupported). Log and continue.
    console.warn("Firebase analytics init failed:", err);
    return undefined;
  }
}