"use client";

import EmployeeTable from "./components/EmployeeTable";
import { useEmployees } from "./components/EmployeesProvider";

export default function Home() {
  const { employees, deleteEmployee } = useEmployees();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="grow p-6">
        <EmployeeTable employees={employees} onDelete={deleteEmployee} />
      </main>
    </div>
  );
}
