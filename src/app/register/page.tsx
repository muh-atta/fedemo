"use client";

import { useState, Suspense } from "react";
import { useAuth } from "../hooks/useAuth";

export const dynamic = "force-dynamic";

function RegisterContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { register } = useAuth();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await register(name, email, password);
    if (!res.ok) setError(res.error || "Registration failed");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm sm:max-w-md bg-purple-700 border border-neutral-800 rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-semibold text-white">
            Create account
          </h1>
          <p className="text-sm md:text-md font-bold text-neutral-400">
            Register to get started
          </p>
        </div>
        {error && <div className="text-sm text-red-400">{error}</div>}
        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg bg-white text-black placeholder-black border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:border-neutral-700 px-3 py-2"
        />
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
          Create account
        </button>
        <p className="text-xs sm:text-sm text-white text-center">
          Already have an account?{" "}
          <a href="/login" className="hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterContent />
    </Suspense>
  );
}
