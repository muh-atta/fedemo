"use client";

import EmployeeForm from "../components/EmployeeForm";
import { useEmployees } from "../components/EmployeesProvider";
import { useRouter } from "next/navigation";
import { useRouteLoading } from "../components/RouteLoader";
import useAuthGuard from "../hooks/useAuthGuard";

export default function EmployeesPage() {
  const { addEmployee } = useEmployees();
  const router = useRouter();
  const { startLoading } = useRouteLoading();
  useAuthGuard()
  return (
    <div>
      <EmployeeForm
        onAdd={(employee) => {
          const { name, position, department, contact } = employee;
          addEmployee({ name, position, department, contact });
          startLoading();
          router.push("/");
        }}
      />
    </div>
  );
}
