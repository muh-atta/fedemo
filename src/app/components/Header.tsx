"use client";

import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isAuth =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  if (isAuth) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-950/70 backdrop-blur supports-backdrop-filter:bg-neutral-950/60 -mx-8 -mt-8">
      <div className="py-4">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
          Employee Management System
        </h1>
      </div>
    </header>
  );
}
