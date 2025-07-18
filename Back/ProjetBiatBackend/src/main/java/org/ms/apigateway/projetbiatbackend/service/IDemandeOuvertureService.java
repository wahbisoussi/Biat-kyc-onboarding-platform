package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import java.util.List;
import java.util.Optional;

public interface IDemandeOuvertureService {
    List<DemandeOuverture> findAll();
    Optional<DemandeOuverture> findById(Long id);
    DemandeOuverture save(DemandeOuverture demandeOuverture);
    DemandeOuverture update(Long id, DemandeOuverture demandeOuverture);
    void deleteById(Long id);
}
