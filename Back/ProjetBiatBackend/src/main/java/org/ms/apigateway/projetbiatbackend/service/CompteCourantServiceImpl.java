package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CompteCourant;
import org.ms.apigateway.projetbiatbackend.repository.CompteCourantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CompteCourantServiceImpl implements ICompteCourantService {

    @Autowired
    private CompteCourantRepository repository;

    @Override
    public List<CompteCourant> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<CompteCourant> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public CompteCourant save(CompteCourant compte) {
        return repository.save(compte);
    }

    @Override
    public CompteCourant update(Long id, CompteCourant compte) {
        return repository.findById(id)
                .map(existing -> {
                    compte.setId(id);
                    return repository.save(compte);
                })
                .orElseThrow(() -> new RuntimeException("Compte courant not found"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
