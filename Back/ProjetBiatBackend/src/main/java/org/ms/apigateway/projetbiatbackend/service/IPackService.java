package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.PackService;

import java.util.List;
import java.util.Optional;

public interface IPackService {
    List<PackService> findAll();

    Optional<PackService> findById(Long id);

    PackService save(PackService packService);

    PackService update(Long id, PackService packService);

    void deleteById(Long id);
}
