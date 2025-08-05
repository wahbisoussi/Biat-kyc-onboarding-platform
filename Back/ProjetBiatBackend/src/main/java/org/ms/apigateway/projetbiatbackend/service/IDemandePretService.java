package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.DemandePret;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;

import java.util.List;
import java.util.Optional;

public interface IDemandePretService {
    List<DemandePret> findAll();
    Optional<DemandePret> findById(Long id);
    DemandePret save(DemandePret demandePret);
    DemandePret update(Long id, DemandePret demandePret);
    void deleteById(Long id);
    List<DemandePret> findByStatutDemande(StatutDemande statutDemande);
    List<DemandePret> findByStatutDemandeWithClient(StatutDemande statutDemande);
    List<DemandePret> findByClientId(Long clientId);
    DemandePret approveRequest(Long requestId, Long adminId, String commentaire);
    DemandePret rejectRequest(Long requestId, Long adminId, String commentaire);
} 