"use client";

import { useCallback, useState } from "react";
import { signIn, signOut } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      try {
        const result = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });
        if (result?.ok) {
          const next = params.get("next") || "/";
          router.push(next);
          return { ok: true } as const;
        }
        return {
          ok: false,
          error: result?.error || "Invalid credentials",
        } as const;
      } finally {
        setLoading(false);
      }
    },
    [params, router]
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      setLoading(true);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          return {
            ok: false,
            error: data?.error || "Registration failed",
          } as const;
        }
        // Auto-login after successful registration
        await signIn("credentials", { redirect: false, email, password });
        const next = params.get("next") || "/";
        router.push(next);
        return { ok: true } as const;
      } finally {
        setLoading(false);
      }
    },
    [params, router]
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  return { login, register, logout, loading };
}
