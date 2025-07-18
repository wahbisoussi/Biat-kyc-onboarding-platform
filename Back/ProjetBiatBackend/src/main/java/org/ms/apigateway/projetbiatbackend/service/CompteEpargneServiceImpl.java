package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CompteEpargne;
import org.ms.apigateway.projetbiatbackend.repository.CompteEpargneRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CompteEpargneServiceImpl implements ICompteEpargneService {

    @Autowired
    private CompteEpargneRepository repository;

    @Override
    public List<CompteEpargne> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<CompteEpargne> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public CompteEpargne save(CompteEpargne compte) {
        return repository.save(compte);
    }

    @Override
    public CompteEpargne update(Long id, CompteEpargne compte) {
        return repository.findById(id)
                .map(existing -> {
                    compte.setId(id);
                    return repository.save(compte);
                })
                .orElseThrow(() -> new RuntimeException("Compte épargne not found"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
