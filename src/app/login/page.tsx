"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRouteLoading } from "../components/RouteLoader";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();
  const { startLoading } = useRouteLoading();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      });
      startLoading();
      console.log("result", result);
      if (result?.ok) {
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
      const next = params.get("next") || "/";
      router.push(next);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-purple-900 border border-neutral-800 rounded-xl p-6 space-y-4"
      >
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-white">Welcome back</h1>
          <p className="text-sm font-bold text-neutral-400">
            Login to your account
          </p>
        </div>
        {error && <div className="text-sm text-red-400">{error}</div>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg bg-white text-black placeholder-black border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:border-neutral-700 px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg bg-white text-black placeholder-black border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:border-neutral-700 px-3 py-2"
        />
        <button
          type="submit"
          className="w-full bg-white text-black font-medium py-2.5 rounded-lg hover:bg-neutral-200 active:bg-neutral-300 transition"
        >
          Login
        </button>
        <p className="text-sm text-white text-center">
          Don't have an account?{" "}
          <a href="/register" className="text-white hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}
