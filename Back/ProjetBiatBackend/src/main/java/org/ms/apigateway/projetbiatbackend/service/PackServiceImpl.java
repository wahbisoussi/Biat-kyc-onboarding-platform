package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.PackService;
import org.ms.apigateway.projetbiatbackend.repository.PackServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PackServiceImpl implements IPackService {

    @Autowired
    private PackServiceRepository repository;

    @Override
    public List<PackService> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<PackService> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public PackService save(PackService packService) {
        return repository.save(packService);
    }

    @Override
    public PackService update(Long id, PackService packService) {
        return repository.findById(id)
                .map(existing -> {
                    packService.setId(id);
                    return repository.save(packService);
                })
                .orElseThrow(() -> new RuntimeException("Pack service non trouvé"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
