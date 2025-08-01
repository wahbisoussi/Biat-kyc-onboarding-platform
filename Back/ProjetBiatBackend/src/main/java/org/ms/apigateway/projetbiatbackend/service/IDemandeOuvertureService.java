package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import java.util.List;
import java.util.Optional;

public interface IDemandeOuvertureService {
    List<DemandeOuverture> findAll();
    Optional<DemandeOuverture> findById(Long id);
    DemandeOuverture save(DemandeOuverture demandeOuverture);
    DemandeOuverture update(Long id, DemandeOuverture demandeOuverture);
    void deleteById(Long id);
    List<DemandeOuverture> findByStatutDemande(StatutDemande statut);
    List<DemandeOuverture> findByClient(Client client);
}
