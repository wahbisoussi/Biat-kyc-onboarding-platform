package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.CompteCourant;
import java.util.List;
import java.util.Optional;

public interface ICompteCourantService {
    List<CompteCourant> findAll();
    Optional<CompteCourant> findById(Long id);
    CompteCourant save(CompteCourant compte);
    CompteCourant update(Long id, CompteCourant compte);
    void deleteById(Long id);
}
