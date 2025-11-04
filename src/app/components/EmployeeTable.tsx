"use client";

import { Employee } from "../types/Employee";

interface EmployeeTableProps {
  employees: Employee[];
  onDelete: (id: number) => void;
}

export default function EmployeeTable({
  employees,
  onDelete,
}: EmployeeTableProps) {
  return (
    <div className="mt-8 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] rounded-2xl border border-gray-100 p-6 items-center justify-center">
      <div className="flex items-center justify-between mb-4 ">
        <h2 className="text-xl font-semibold text-gray-800">
          Company Employees
        </h2>

        <span className="text-sm bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-medium shadow-sm">
          Active Employees
        </span>
      </div>

      <div className="w-full h-[1px] bg-purple-300/50 via-gray-300 to-transparent mb-4"></div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600 border-b">
              <th className="pb-3 px-4">ID</th>
              <th className="pb-3 px-4">Name</th>
              <th className="pb-3 px-4">Department</th>
              <th className="pb-3 px-4">Contact</th>
              <th className="pb-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {employees.map((emp, index) => (
              <tr key={emp.id} className="border-b hover:bg-gray-50 transition">
                <td className="py-4 px-4 font-semibold">{index + 1}</td>

                {/* Name + Avatar */}
                <td className="py-4 px-4 flex items-center gap-3">
                  <span className="font-medium text-purple-600 hover:underline cursor-pointer">
                    {emp.name}
                  </span>
                </td>

                <td className="py-4 px-4 text-gray-600">{emp.department}</td>

                {/* Contact */}
                <td className="py-4 px-4">
                  <div className="text-gray-700">{emp.contact}</div>
                </td>

                <td className="py-4 px-4 text-center">
                  <button
                    className="text-red-500 text-lg hover:text-gray-700 px-2"
                    onClick={() => onDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-400">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
