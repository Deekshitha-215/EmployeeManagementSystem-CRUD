package com.example.employee1;

import java.util.List;

public interface EmployeeService {

    // Add Employee
    Employee saveEmployee(Employee employee);

    // Get All Employees
    List<Employee> getAllEmployees();

    // Get Employee By ID
    Employee getEmployeeById(Integer id);

    // Update Employee
    Employee updateEmployee(Integer id, Employee employee);

    // Delete Employee
    void deleteEmployee(Integer id);
}