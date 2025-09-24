package org.example.service;

import org.example.dto.Employee;

import java.util.List;

public interface EmployeeService {
    List<Employee> getAll();
    Employee getEmployeeById(Long id);
    void addEmployee(Employee employee);
    void updateEmployeeById(Employee employee);
    void deleteEmployeeById(Long id);
}
