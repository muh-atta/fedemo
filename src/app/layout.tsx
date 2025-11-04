import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "./components/Sidebar";
import { RouteLoadingProvider } from "./components/RouteLoader";
import { EmployeesProvider } from "./components/EmployeesProvider";
import Header from "./components/Header";
import MainContainer from "./components/MainContainer";

export const metadata: Metadata = {
  title: "Employee Management System",
  description: "CRUD system with Next.js + Tailwind + TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 flex flex-col lg:flex-row min-h-screen overflow-x-hidden">
        <RouteLoadingProvider>
          <EmployeesProvider>
            {/* Sidebar (mobile top bar inside) */}
            <Sidebar />

            {/* Main content */}
            <MainContainer>
              <div className="mx-auto max-w-6xl">{children}</div>
            </MainContainer>
          </EmployeesProvider>
        </RouteLoadingProvider>
      </body>
    </html>
  );
}
