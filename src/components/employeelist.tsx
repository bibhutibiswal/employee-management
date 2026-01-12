import React, { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";

const EmployeeList = () => {
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    getEmployees().then((res) => setEmployees(res.data));
  }, []);

  return (
    <div>
      <h2>Employees</h2>
      <ul>
        {employees.map((e) => (
          <li key={e.id}>{e.fullName} - {e.department}</li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;
