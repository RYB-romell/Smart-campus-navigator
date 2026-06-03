import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api.js";

const AuthContext = createContext(null);

const roleRedirects = {
  student: "/student/dashboard",
  lecturer: "/lecturer/dashboard",
  admin: "/admin/dashboard"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("ub_nav_token")));

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const token = localStorage.getItem("ub_nav_token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await authApi.me();
        if (active) setUser(normalizeUser(data.user));
      } catch {
        localStorage.removeItem("ub_nav_token");
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, []);

  async function login(payload) {
    const { data } = await authApi.login(payload);
    localStorage.setItem("ub_nav_token", data.token);
    setUser(normalizeUser(data.user));
    return data.redirectTo || roleRedirects[data.user.role];
  }

  async function register(payload) {
    const { data } = await authApi.register(payload);
    if (data.token) {
      localStorage.setItem("ub_nav_token", data.token);
      setUser(normalizeUser(data.user));
    }
    return data.redirectTo || roleRedirects[data.user.role];
  }

  function logout() {
    localStorage.removeItem("ub_nav_token");
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout, roleRedirects }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

function normalizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    fullName: user.fullName || user.full_name,
    email: user.email,
    role: user.role,
    status: user.status
  };
}
