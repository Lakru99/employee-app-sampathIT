package org.example.service;

import lombok.RequiredArgsConstructor;
import org.example.dto.Employee;
import org.example.entity.EmployeeEntity;
import org.example.repository.EmployeeRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService{
    private final EmployeeRepository repository;
    private final ModelMapper mapper;

    @Override
    public List<Employee> getAll() {
        List<Employee> employeeList = new ArrayList<>();
        repository.findAll().forEach(entity ->{
            employeeList.add(mapper.map(entity, Employee.class));
        });
        return employeeList;
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return mapper.map(repository.findById(id), Employee.class);
    }

    @Override
    public void addEmployee(Employee employee) {
        repository.save(mapper.map(employee, EmployeeEntity.class));
    }

    @Override
    public void updateEmployeeById(Employee employee) {
        repository.save(mapper.map(employee, EmployeeEntity.class));
    }

    @Override
    public void deleteEmployeeById(Long id) {
        repository.deleteById(id);
    }
}
