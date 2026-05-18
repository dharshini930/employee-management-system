package com.ems.service;

import com.ems.entity.Department;
import com.ems.entity.Employee;
import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class EmployeeService {

    @Autowired private EmployeeRepository employeeRepository;
    @Autowired private DepartmentRepository departmentRepository;

    public Page<Employee> getAllEmployees(int page, int size, String sortBy, String direction, String search) {
        Sort sort = direction.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        if (search != null && !search.isBlank()) {
            return employeeRepository.searchEmployees(search.trim(), pageable);
        }
        return employeeRepository.findAll(pageable);
    }

    public Employee getById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
    }

    public Employee create(Employee employee) {
        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new RuntimeException("Email already in use: " + employee.getEmail());
        }
        return employeeRepository.save(employee);
    }

    public Employee update(Long id, Employee updated) {
        Employee existing = getById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setPhone(updated.getPhone());
        existing.setPosition(updated.getPosition());
        existing.setSalary(updated.getSalary());
        existing.setStatus(updated.getStatus());
        existing.setDepartment(updated.getDepartment());
        if (!existing.getEmail().equals(updated.getEmail()) && employeeRepository.existsByEmail(updated.getEmail())) {
            throw new RuntimeException("Email already in use");
        }
        existing.setEmail(updated.getEmail());
        return employeeRepository.save(existing);
    }

    public void delete(Long id) {
        if (!employeeRepository.existsById(id)) throw new RuntimeException("Employee not found");
        employeeRepository.deleteById(id);
    }

    public long count() {
        return employeeRepository.count();
    }
}
