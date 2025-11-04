"use client";

import { usePathname } from "next/navigation";

export default function MainContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuth =
    pathname.startsWith("/login") || pathname.startsWith("/register");
  const leftMargin = isAuth ? "" : " lg:ml-64";

  return <main className={`flex-1 p-8${leftMargin}`}>{children}</main>;
}
