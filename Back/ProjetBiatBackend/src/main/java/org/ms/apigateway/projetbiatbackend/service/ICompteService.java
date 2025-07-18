package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Compte;
import java.util.List;
import java.util.Optional;

public interface ICompteService {
    List<Compte> findAll();
    Optional<Compte> findById(Long id);
    Compte save(Compte compte);
    Compte update(Long id, Compte compte);
    void deleteById(Long id);
}
