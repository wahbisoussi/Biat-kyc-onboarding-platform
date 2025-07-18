package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.ProduitBancaire;
import org.ms.apigateway.projetbiatbackend.repository.ProduitBancaireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProduitBancaireServiceImpl implements IProduitBancaireService {

    @Autowired
    private ProduitBancaireRepository repository;

    @Override
    public List<ProduitBancaire> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<ProduitBancaire> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public ProduitBancaire save(ProduitBancaire produitBancaire) {
        return repository.save(produitBancaire);
    }

    @Override
    public ProduitBancaire update(Long id, ProduitBancaire produitBancaire) {
        return repository.findById(id)
                .map(existing -> {
                    produitBancaire.setId(id);
                    return repository.save(produitBancaire);
                })
                .orElseThrow(() -> new RuntimeException("Produit bancaire non trouvé"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
