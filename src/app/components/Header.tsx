"use client";

import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Header() {
  const pathname = usePathname();

  const isAuth =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  if (isAuth) return null;
  const handleLogout = () => {
    signOut({ callbackUrl: "/login" });
  };
  return (
    <header className="bg-purple-800 w-full h-16 flex items-center px-6 shadow-md">
      <button
        onClick={handleLogout}
        className="ml-auto flex items-center justify-center gap-2 text-black font-bold bg-white duration-300 py-2 px-4 rounded-xl shadow-md hover:shadow-lg active:scale-95"
      >
        <LogOut size={18} />
        Logout
      </button>
    </header>
  );
}
