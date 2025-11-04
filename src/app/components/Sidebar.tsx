"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useRouteLoading } from "./RouteLoader";

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Employees", href: "/employees" },
  { name: "Reports", href: "/reports" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { startLoading } = useRouteLoading();

  const isAuth =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  return (
    <>
      {/* Mobile Top Bar */}
      {/* Mobile Top Bar */}
      {!isAuth && (
        <div className="lg:hidden flex items-center justify-between bg-purple-600 text-white px-4 py-3 shadow-md">
          <h1 className="text-lg font-semibold tracking-wide">Admin Panel</h1>

          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-purple-500 transition"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      )}

      {/* Sidebar */}
      {!isAuth && (
        <aside
          className={`fixed z-40 top-0 left-0 h-full w-64 transform transition-all duration-500 ease-in-out shadow-2xl border-r border-gray-200 
          bg-white lg:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="bg-purple-600 h-16 flex items-center justify-between px-6 shadow-md">
            <h2 className="text-lg text-white font-bold">Management System</h2>
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-white/80 hover:text-white transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Section */}
          <nav className="flex flex-col justify-between p-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      startLoading();
                      setOpen(false);
                    }}
                    className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300
                      ${
                        active
                          ? "bg-purple-100 text-purple-700 shadow-sm scale-[1.02]"
                          : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        </aside>
      )}
    </>
  );
}
