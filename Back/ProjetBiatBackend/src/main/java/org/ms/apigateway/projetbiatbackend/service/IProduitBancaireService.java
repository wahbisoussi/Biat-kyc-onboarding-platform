package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.ProduitBancaire;
import java.util.List;
import java.util.Optional;

public interface IProduitBancaireService {
    List<ProduitBancaire> findAll();
    Optional<ProduitBancaire> findById(Long id);
    ProduitBancaire save(ProduitBancaire produitBancaire);
    ProduitBancaire update(Long id, ProduitBancaire produitBancaire);
    void deleteById(Long id);
}
