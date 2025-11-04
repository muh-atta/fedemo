"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { Employee } from "../types/Employee";

type EmployeesContextValue = {
  employees: Employee[];
  addEmployee: (employee: Omit<Employee, "id">) => Employee;
  deleteEmployee: (id: number) => void;
};

const EmployeesContext = createContext<EmployeesContextValue | null>(null);

export function useEmployees() {
  const ctx = useContext(EmployeesContext);
  if (!ctx)
    throw new Error("useEmployees must be used within EmployeesProvider");
  return ctx;
}

export function EmployeesProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const addEmployee = useCallback((employee: Omit<Employee, "id">) => {
    const newEmployee: Employee = { id: Date.now(), ...employee };
    setEmployees((prev) => [...prev, newEmployee]);
    return newEmployee;
  }, []);

  const deleteEmployee = useCallback((id: number) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const value = useMemo(
    () => ({ employees, addEmployee, deleteEmployee }),
    [employees, addEmployee, deleteEmployee]
  );

  return (
    <EmployeesContext.Provider value={value}>
      {children}
    </EmployeesContext.Provider>
  );
}

