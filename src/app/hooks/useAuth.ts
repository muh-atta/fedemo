"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  async function register(name: string, email: string, password: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || "Register failed" };
      // cookie set by server -> user is logged in
      return { ok: true, user: data.user };
    } catch (err: any) {
      return { ok: false, error: err?.message || "Register failed" };
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || "Login failed" };
      // cookie set by server -> user is logged in
      return { ok: true, user: data.user };
    } catch (err: any) {
      return { ok: false, error: err?.message || "Login failed" };
    } finally {
      setLoading(false);
    }
  }
  
  return { register, login, loading };
}
