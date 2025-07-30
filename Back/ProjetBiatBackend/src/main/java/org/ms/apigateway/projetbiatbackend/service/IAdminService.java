package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface IAdminService {
    List<Admin> findAll();
    Optional<Admin> findById(Long id);
    Admin save(Admin admin);
    Admin update(Long id, Admin admin);
    void deleteById(Long id);
    Optional<Admin> findByEmail(String email);
    List<Map<String, Object>> getPendingRequests();
    void approveRequest(Long requestId);
    void rejectRequest(Long requestId);
}
