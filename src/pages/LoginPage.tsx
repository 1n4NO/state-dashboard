import React, { useState } from "react";
import { useAuthStore } from "../auth/authStore";

const API_BASE = import.meta.env.VITE_API_URL as string;

export const LoginPage: React.FC = () => {
  const { login, isLoggingIn, loginError } = useAuthStore();
  const [adminId, setAdminId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminId.trim()) return;
    await login(adminId.trim(), API_BASE);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-base)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "40px 36px",
        width: "100%",
        maxWidth: 380,
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "linear-gradient(135deg, var(--nda), #dc2626)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 900, color: "#fff",
          }}>⬡</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)" }}>
              PolInsight India
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 1 }}>
              Superadmin Access
            </div>
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>
          Sign in
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 28 }}>
          Enter your admin ID to access the dashboard.
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Admin ID
          </label>
          <input
            type="text"
            value={adminId}
            onChange={e => setAdminId(e.target.value)}
            placeholder="e.g. uid_abc123"
            autoFocus
            disabled={isLoggingIn}
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "10px 14px",
              color: "var(--text-primary)",
              fontSize: 13,
              outline: "none",
              marginBottom: 16,
              opacity: isLoggingIn ? 0.6 : 1,
            }}
          />

          {loginError && (
            <div style={{
              background: "#ef444420",
              border: "1px solid #ef4444",
              borderRadius: 8,
              padding: "8px 12px",
              fontSize: 12,
              color: "#ef4444",
              marginBottom: 16,
            }}>
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn || !adminId.trim()}
            style={{
              width: "100%",
              padding: "11px 0",
              borderRadius: 8,
              border: "none",
              cursor: isLoggingIn || !adminId.trim() ? "not-allowed" : "pointer",
              background: isLoggingIn || !adminId.trim() ? "var(--bg-elevated)" : "var(--nda)",
              color: isLoggingIn || !adminId.trim() ? "var(--text-muted)" : "#fff",
              fontSize: 13,
              fontWeight: 700,
              transition: "all 0.15s",
            }}
          >
            {isLoggingIn ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div style={{ marginTop: 24, padding: "12px 14px", background: "var(--bg-elevated)", borderRadius: 8 }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", lineHeight: 1.6 }}>
            <span style={{ color: "var(--nda)", fontWeight: 700 }}>Superadmin only.</span>{" "}
            This dashboard requires a <code style={{ fontSize: 10 }}>role_id = 0</code> admin account in the backend.
          </div>
        </div>
      </div>
    </div>
  );
};
