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
    <div className="mt-10 px-4 sm:px-0">
      {/* Section Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-purple-700">
          Employee Records
        </h1>
        <p className="mt-1 text-gray-500">
          View all registered employees in the system
        </p>
      </div>
      <div className="mt-8 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] rounded-2xl border border-gray-100 p-4 sm:p-6 items-center justify-center">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 ">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Company Employees
          </h2>

          <span className="self-start sm:self-auto text-xs sm:text-sm bg-purple-100 text-purple-600 px-2 sm:px-3 py-1 rounded-full font-medium shadow-sm">
            Active Employees
          </span>
        </div>

        <div className="w-full h-px bg-purple-300/50 mb-4"></div>

        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="min-w-full text-xs sm:text-sm whitespace-nowrap">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 sm:pb-3 px-3 sm:px-4">ID</th>
                <th className="pb-2 sm:pb-3 px-3 sm:px-4">Name</th>
                <th className="pb-2 sm:pb-3 px-3 sm:px-4">Department</th>
                <th className="pb-2 sm:pb-3 px-3 sm:px-4">Contact</th>
                <th className="pb-2 sm:pb-3 px-3 sm:px-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="text-gray-800">
              {employees.map((emp, index) => (
                <tr
                  key={emp.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 sm:py-4 px-3 sm:px-4 font-semibold">
                    {index + 1}
                  </td>

                  {/* Name */}
                  <td className="py-3 sm:py-4 px-3 sm:px-4">
                    <span className="font-medium text-purple-600 hover:underline cursor-pointer">
                      {emp.name}
                    </span>
                  </td>

                  <td className="py-3 sm:py-4 px-3 sm:px-4 text-gray-600">
                    {emp.department}
                  </td>

                  {/* Contact */}
                  <td className="py-3 sm:py-4 px-3 sm:px-4">
                    <div className="text-gray-700">{emp.contact}</div>
                  </td>

                  <td className="py-3 sm:py-4 px-3 sm:px-4 text-center">
                    <button
                      className="text-red-500 text-base sm:text-lg hover:text-gray-700 px-2"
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
    </div>
  );
}
