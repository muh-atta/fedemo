"use client";

import { useState } from "react";
import { Employee } from "../types/Employee";

interface EmployeeFormProps {
  onAdd: (employee: Employee) => void;
}

export default function EmployeeForm({ onAdd }: EmployeeFormProps) {
  const [formData, setFormData] = useState<Omit<Employee, "id">>({
    name: "",
    position: "",
    department: "",
    contact: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.position || !formData.department || !formData.contact) {
      setError("Please fill in all fields");
      return;
    }

    onAdd({ id: Date.now(), ...formData });
    setFormData({ name: "", position: "", department: "", contact: "" });
    setError("");
  };

  const inputClasses = (value: string) =>
    `w-full rounded-lg border ${
      value === "" && error ? "border-red-500" : "border-gray-300"
    } bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 px-3 py-2 transition-all`;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="bg-purple-600 text-white p-6">
          <h2 className="text-2xl font-bold text-center">Add Employee Form</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {error && (
            <p className="text-red-500 text-center font-medium">{error}</p>
          )}

          <div>
            <label className="text-gray-700 font-medium mb-1 block">Employee Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
              className={inputClasses(formData.name)}
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium mb-1 block">Position</label>
            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="Enter position"
              className={inputClasses(formData.position)}
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium mb-1 block">Department</label>
            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Enter department"
              className={inputClasses(formData.department)}
            />
          </div>

          <div>
            <label className="text-gray-700 font-medium mb-1 block">Contact Info</label>
            <input
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Phone"
              className={inputClasses(formData.contact)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition-all hover:shadow-lg active:scale-95"
          >
            Add Employee
          </button>
        </form>
      </div>
    </div>
  );
}
