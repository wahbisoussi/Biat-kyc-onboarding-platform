package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CompteEpargne;
import java.util.List;
import java.util.Optional;

public interface ICompteEpargneService {
    List<CompteEpargne> findAll();
    Optional<CompteEpargne> findById(Long id);
    CompteEpargne save(CompteEpargne compte);
    CompteEpargne update(Long id, CompteEpargne compte);
    void deleteById(Long id);
}
