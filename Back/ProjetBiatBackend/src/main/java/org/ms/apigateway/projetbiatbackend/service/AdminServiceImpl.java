package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AdminServiceImpl implements IAdminService {

    @Autowired
    private AdminRepository repository;

    @Override
    public List<Admin> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<Admin> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Admin save(Admin admin) {
        return repository.save(admin);
    }

    @Override
    public Admin update(Long id, Admin admin) {
        return repository.findById(id)
                .map(existing -> {
                    admin.setId(id);
                    return repository.save(admin);
                })
                .orElseThrow(() -> new RuntimeException("Admin not found"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
