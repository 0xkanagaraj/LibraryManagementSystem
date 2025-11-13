import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export interface User {
  id: string;
  name: string;
  borrowedBookIds: string[];
  wishlistBookIds: string[];
}

interface AuthContextValue {
  user: User | null;
  isLoggedIn: boolean;
  login: (name: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth:user");
      if (raw) {
        const parsed: User = JSON.parse(raw);
        setUser(parsed);
      }
    } catch (e) {
      console.error("Failed to hydrate user from localStorage:", e);
    }
  }, []);

  const normalize = (u: Record<string, unknown>): User => ({
    id: String(u.id),
    name: String(u.name),
    borrowedBookIds: Array.isArray(u.borrowedBookIds) ? u.borrowedBookIds : [],
    wishlistBookIds: Array.isArray(u.wishlistBookIds) ? u.wishlistBookIds : [],
  });

  const persist = useCallback((u: User | null) => {
    setUser(u);
    try {
      if (u) localStorage.setItem("auth:user", JSON.stringify(u));
      else localStorage.removeItem("auth:user");
    } catch (e) {
      console.error("Failed to persist user:", e);
    }
  }, []);

  const login = useCallback(async (name: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // Try to reuse last known id to prevent data loss across logins
      let lastId: string | null = null;
      try { lastId = localStorage.getItem("auth:lastUserId"); } catch (e) { console.error("Failed to get lastUserId:", e); }
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lastId ? { id: lastId, name } : { name }),
      });
      if (!res.ok) throw new Error("Login failed");
      const raw = await res.json();
      const data = normalize(raw);
      persist(data);
      try { localStorage.setItem("auth:lastUserId", data.id); } catch (e) { console.error("Failed to set lastUserId:", e); }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Login failed";
      setError(msg);
      throw e;
    } finally {
      setIsLoading(false);
    }
  }, [persist]);

  const logout = useCallback(() => {
    // Clear the user and forget the lastUserId to allow fresh login
    setError(null);
    persist(null);
    try {
      localStorage.removeItem("auth:lastUserId");
    } catch (e) {
      console.error("Failed to clear lastUserId:", e);
    }
  }, [persist]);

  const refreshUser = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/users/${user.id}`);
      if (res.ok) {
        const raw = await res.json();
        const fresh = normalize(raw);
        persist(fresh);
      }
    } catch (e) {
      console.error("Failed to refresh user:", e);
    }
  }, [user, persist]);

  const value = useMemo(
    () => ({ user, isLoggedIn: !!user, login, logout, refreshUser, isLoading, error }),
    [user, login, logout, refreshUser, isLoading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
