package com.example.employee1;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository repository;

    // Add Employee
    @Override
    public Employee saveEmployee(Employee employee) {
        return repository.save(employee);
    }

    // Get All Employees
    @Override
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // Get Employee By ID
    @Override
    public Employee getEmployeeById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    // Update Employee
    @Override
    public Employee updateEmployee(Integer id, Employee employee) {

        System.out.println("Searching Employee ID : " + id);

        Employee existing = repository.findById(id).orElse(null);

        if (existing == null) {
            System.out.println("Employee Not Found");
            return null;
        }

        System.out.println("Employee Found");

        existing.setName(employee.getName());
        existing.setDesignation(employee.getDesignation());
        existing.setDepartment(employee.getDepartment());
        existing.setSalary(employee.getSalary());

        Employee updatedEmployee = repository.save(existing);

        System.out.println("Employee Updated Successfully");

        return updatedEmployee;
    }

    // Delete Employee
    @Override
    public void deleteEmployee(Integer id) {
        repository.deleteById(id);
    }
}