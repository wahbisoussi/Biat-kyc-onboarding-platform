package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Compte;
import org.ms.apigateway.projetbiatbackend.repository.CompteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CompteServiceImpl implements ICompteService {

    @Autowired
    private CompteRepository repository;

    @Override
    public List<Compte> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<Compte> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Compte save(Compte compte) {
        return repository.save(compte);
    }

    @Override
    public Compte update(Long id, Compte compte) {
        return repository.findById(id)
                .map(existing -> {
                    compte.setId(id);
                    return repository.save(compte);
                })
                .orElseThrow(() -> new RuntimeException("Compte non trouvé"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
