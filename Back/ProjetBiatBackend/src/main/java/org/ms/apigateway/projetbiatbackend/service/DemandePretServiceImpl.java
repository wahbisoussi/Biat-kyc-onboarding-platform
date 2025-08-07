package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandePret;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.repository.DemandePretRepository;
import org.ms.apigateway.projetbiatbackend.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class DemandePretServiceImpl implements IDemandePretService {

    @Autowired
    private DemandePretRepository repository;

    @Autowired
    private AdminRepository adminRepository;

    @Override
    public List<DemandePret> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<DemandePret> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public DemandePret save(DemandePret demandePret) {
        return repository.save(demandePret);
    }

    @Override
    public DemandePret update(Long id, DemandePret demandePret) {
        return repository.findById(id)
                .map(existing -> {
                    demandePret.setId(id);
                    return repository.save(demandePret);
                })
                .orElseThrow(() -> new RuntimeException("Demande de prêt non trouvée"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<DemandePret> findByStatutDemande(StatutDemande statutDemande) {
        return repository.findByStatutDemande(statutDemande);
    }


    @Override
    public List<DemandePret> findByClientId(Long clientId) {
        return repository.findByClientId(clientId);
    }

    @Override
    public DemandePret approveRequest(Long requestId, Long adminId, String commentaire) {
        DemandePret demande = repository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Demande de prêt non trouvée"));
        
        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin non trouvé"));

        // Delete the request from database after approval
        repository.deleteById(requestId);
        
        // Return the demande before deletion for response
        demande.setStatutDemande(StatutDemande.VALIDE);
        demande.setAdminDecision(admin);
        demande.setDateDecision(LocalDate.now());
        demande.setCommentaireAdmin(commentaire);

        return demande;
    }

    @Override
    public DemandePret rejectRequest(Long requestId, Long adminId, String commentaire) {
        DemandePret demande = repository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Demande de prêt non trouvée"));
        
        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin non trouvé"));

        // Delete the request from database after rejection
        repository.deleteById(requestId);
        
        // Return the demande before deletion for response
        demande.setStatutDemande(StatutDemande.REJETEE);
        demande.setAdminDecision(admin);
        demande.setDateDecision(LocalDate.now());
        demande.setCommentaireAdmin(commentaire);

        return demande;
    }

    @Override
    public List<DemandePret> findByStatutDemandeWithClient(StatutDemande statut) {
        List<DemandePret> loans = repository.findPendingWithClients(statut);
        loans.forEach(loan -> {
            if(loan.getClient() == null) {
                loan.setClient(new Client()); // Empty client as fallback
            }
        });
        return loans;
    }
} 