"use client";

import useAuthGuard from "../hooks/useAuthGuard";

export default function SettingsPage() {
  useAuthGuard()
  
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <p className="text-gray-600">Configure your application preferences here.</p>
    </div>
  );
}
