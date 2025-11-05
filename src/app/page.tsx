"use client";
import EmployeeTable from "./components/EmployeeTable";
import { useEmployees } from "./components/EmployeesProvider";
import useAuthGuard   from "./hooks/useAuthGuard";

export default function Home() {
  const { employees, deleteEmployee } = useEmployees();
  useAuthGuard();
  return (
    <div className="flex flex-col min-h-screen">
      <main className="grow p-6">
        <EmployeeTable employees={employees} onDelete={deleteEmployee} />
      </main>
    </div>
  );
}
