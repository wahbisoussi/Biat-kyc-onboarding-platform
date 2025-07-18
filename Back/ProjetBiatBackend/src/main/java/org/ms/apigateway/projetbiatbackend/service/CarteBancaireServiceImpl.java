package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CarteBancaire;
import org.ms.apigateway.projetbiatbackend.repository.CarteBancaireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CarteBancaireServiceImpl implements ICarteBancaireService {

    @Autowired
    private CarteBancaireRepository repository;

    @Override
    public List<CarteBancaire> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<CarteBancaire> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public CarteBancaire save(CarteBancaire carte) {
        return repository.save(carte);
    }

    @Override
    public CarteBancaire update(Long id, CarteBancaire carte) {
        return repository.findById(id)
                .map(existing -> {
                    carte.setId(id);
                    return repository.save(carte);
                })
                .orElseThrow(() -> new RuntimeException("Carte non trouvée"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
