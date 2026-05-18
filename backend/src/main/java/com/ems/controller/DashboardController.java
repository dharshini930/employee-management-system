package com.ems.controller;

import com.ems.repository.DepartmentRepository;
import com.ems.repository.EmployeeRepository;
import com.ems.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired private EmployeeRepository employeeRepository;
    @Autowired private DepartmentRepository departmentRepository;
    @Autowired private UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        long totalEmployees = employeeRepository.count();
        long totalDepartments = departmentRepository.count();
        long totalUsers = userRepository.count();

        var recentEmployees = employeeRepository.findAll(
            PageRequest.of(0, 5, Sort.by("hireDate").descending())
        ).getContent();

        return ResponseEntity.ok(Map.of(
            "totalEmployees", totalEmployees,
            "totalDepartments", totalDepartments,
            "totalUsers", totalUsers,
            "recentEmployees", recentEmployees
        ));
    }
}
