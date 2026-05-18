package com.ems.service;

import com.ems.entity.Department;
import com.ems.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    @Autowired private DepartmentRepository departmentRepository;

    public List<Department> getAll() { return departmentRepository.findAll(); }

    public Department getById(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found"));
    }

    public Department create(Department dept) {
        if (departmentRepository.existsByName(dept.getName()))
            throw new RuntimeException("Department already exists: " + dept.getName());
        return departmentRepository.save(dept);
    }

    public Department update(Long id, Department updated) {
        Department existing = getById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setLocation(updated.getLocation());
        return departmentRepository.save(existing);
    }

    public void delete(Long id) {
        departmentRepository.deleteById(id);
    }

    public long count() { return departmentRepository.count(); }
}
