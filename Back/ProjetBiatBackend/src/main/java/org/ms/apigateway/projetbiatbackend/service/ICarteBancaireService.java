package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CarteBancaire;
import java.util.List;
import java.util.Optional;

public interface ICarteBancaireService {
    List<CarteBancaire> findAll();
    Optional<CarteBancaire> findById(Long id);
    CarteBancaire save(CarteBancaire carte);
    CarteBancaire update(Long id, CarteBancaire carte);
    void deleteById(Long id);
}
