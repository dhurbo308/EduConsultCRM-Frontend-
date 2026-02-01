"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "@/app/lib/api";
import socket from "../lib/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMe() {
      try {
        const data = await apiFetch("/api/auth/me");
        setUser(data.user);
        socket.emit("join", data.user._id);

      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    loadMe();
  }, []);

  useEffect(() => {
  if (user?._id) {
    socket.emit("join", user._id);
    console.log("Joined socket room:", user._id);
  }
}, [user]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
