import axios from "axios";
import { Employee } from "../models/employeeModel";

const api = axios.create({
//   baseURL: "https://localhost:5001/api",
baseURL :"https://localhost:7073/api/employees",
});

// Get all employees
export const getEmployees = () => api.get<Employee[]>("/employees");

// Add a new employee
export const addEmployee = (data: Employee) => api.post<Employee>("/employees", data);

// Update an existing employee
export const updateEmployee = (id: number, data: Employee) =>
  api.put<Employee>(`/employees/${id}`, data);

// Delete an employee
export const deleteEmployee = (id: number) => api.delete(`/employees/${id}`);
