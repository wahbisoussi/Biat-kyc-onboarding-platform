package org.ms.apigateway.projetbiatbackend.repository;

import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DemandeOuvertureRepository extends JpaRepository<DemandeOuverture, Long> {
    List<DemandeOuverture> findByStatutDemande(StatutDemande statut);
    List<DemandeOuverture> findByClient(Client client);
}
