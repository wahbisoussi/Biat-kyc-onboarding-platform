package org.ms.apigateway.projetbiatbackend.repository;

import org.ms.apigateway.projetbiatbackend.entity.DemandePret;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DemandePretRepository extends JpaRepository<DemandePret, Long> {
    List<DemandePret> findByStatutDemande(StatutDemande statutDemande);
    List<DemandePret> findByClientId(Long clientId);
    Optional<DemandePret> findByIdAndClientId(Long id, Long clientId);
    
    @Query("SELECT dp FROM DemandePret dp JOIN FETCH dp.client WHERE dp.statutDemande = :statutDemande")
    List<DemandePret> findByStatutDemandeWithClient(StatutDemande statutDemande);
} 