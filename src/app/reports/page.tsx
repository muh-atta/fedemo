"use client";

import useAuthGuard from "../hooks/useAuthGuard";

export default function ReportsPage() {
  useAuthGuard();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <p className="text-gray-600">Generate and view your reports here.</p>
    </div>
  );
}
