/**
 * authStore.ts — Zustand store for superadmin session in state-dashboard.
 *
 * Session is persisted to sessionStorage so it survives page refreshes
 * but is cleared when the tab closes.
 */

import { create } from "zustand";
import { buildAuthHeaders } from "./shared";

export interface AdminUser {
  id: string;
  name: string;
  phone?: string;
  role_id: number;
  type: string;
}

interface AuthState {
  adminUser: AdminUser | null;
  isLoggedIn: boolean;
  isLoggingIn: boolean;
  loginError: string | null;
  login: (adminId: string, apiBase: string) => Promise<boolean>;
  logout: () => void;
  /** Build auth headers for a request using the stored admin session. */
  getAuthHeaders: () => Record<string, string> | null;
}

const SESSION_KEY = "polinsight_admin";

function loadSession(): AdminUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AdminUser) : null;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  adminUser: loadSession(),
  isLoggedIn: !!loadSession(),
  isLoggingIn: false,
  loginError: null,

  login: async (adminId, apiBase) => {
    set({ isLoggingIn: true, loginError: null });
    try {
      const res = await fetch(`${apiBase}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: adminId, type: "admins" }),
      });
      const json = await res.json();

      if (json.status !== 200) {
        set({ isLoggingIn: false, loginError: json.message || "Login failed." });
        return false;
      }

      const user = json.user as AdminUser;

      // Enforce superadmin only (role_id = 0)
      if (user.role_id !== 0) {
        set({
          isLoggingIn: false,
          loginError: "Access denied. Superadmin account required.",
        });
        return false;
      }

      sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
      set({ adminUser: user, isLoggedIn: true, isLoggingIn: false });
      return true;
    } catch (err) {
      set({
        isLoggingIn: false,
        loginError: "Could not reach the server. Check your connection.",
      });
      return false;
    }
  },

  logout: () => {
    sessionStorage.removeItem(SESSION_KEY);
    set({ adminUser: null, isLoggedIn: false, loginError: null });
  },

  getAuthHeaders: () => {
    const { adminUser } = get();
    if (!adminUser) return null;
    return buildAuthHeaders(adminUser.id, adminUser.type);
  },
}));

/**
 * Convenience wrapper: fetch() with admin auth headers pre-applied.
 * Returns null if no session exists.
 */
export async function authedFetch(
  url: string,
  init: RequestInit = {}
): Promise<Response | null> {
  const headers = useAuthStore.getState().getAuthHeaders();
  if (!headers) return null;
  return fetch(url, {
    ...init,
    headers: { ...(init.headers as Record<string, string>), ...headers },
  });
}
