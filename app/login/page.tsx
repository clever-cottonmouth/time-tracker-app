"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "48px 20px",
    background:
      "linear-gradient(180deg, rgba(246,248,255,1) 0%, rgba(238,247,255,1) 100%)",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#0f1724",
  },
  container: {
    width: "100%",
    maxWidth: "400px", // Matches col-lg-4 width (approx. 400px)
    borderRadius: "16px",
    padding: "28px",
    background: "linear-gradient(180deg, rgba(255,255,255,0.92), #ffffff)",
    boxShadow: "0 20px 50px rgba(16,24,40,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  title: {
    fontSize: "24px", // Matches h3 size
    fontWeight: 800,
    margin: 0,
    textAlign: "center",
    letterSpacing: "-0.01em",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#1f2937",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    color: "#1f2937",
    backgroundColor: "#fff",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  },
  inputFocus: {
    borderColor: "#2563eb",
    boxShadow: "0 0 0 3px rgba(37,99,235,0.1)",
  },
  button: {
    padding: "10px 12px",
    borderRadius: "10px",
    background: "linear-gradient(90deg, #2563eb, #1e3a8a)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "14px",
    textAlign: "center",
    transition: "background 0.2s ease",
  },
  buttonDisabled: {
    background: "#9ca3af",
    cursor: "not-allowed",
  },
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ message: "Login failed" }));
        throw new Error(err?.message || "Login failed");
      }
      toast.success("Logged in");
      router.push("/");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Login</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              required
              type="email"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={(e) =>
                Object.assign(e.target.style, styles.inputFocus)
              }
              onBlur={(e) =>
                Object.assign(e.target.style, {
                  borderColor: "#d1d5db",
                  boxShadow: "none",
                })
              }
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              required
              type="password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={(e) =>
                Object.assign(e.target.style, styles.inputFocus)
              }
              onBlur={(e) =>
                Object.assign(e.target.style, {
                  borderColor: "#d1d5db",
                  boxShadow: "none",
                })
              }
            />
          </div>
          <button
            type="submit"
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}