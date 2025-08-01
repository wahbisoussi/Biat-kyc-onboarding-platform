package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.repository.AdminRepository;
import org.ms.apigateway.projetbiatbackend.service.IDemandeOuvertureService;
import org.ms.apigateway.projetbiatbackend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class AdminServiceImpl implements IAdminService {

    @Autowired
    private AdminRepository repository;

    @Autowired
    private IDemandeOuvertureService demandeOuvertureService;

    @Autowired
    private EmailService emailService;

    @Override
    public List<Admin> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<Admin> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Admin save(Admin admin) {
        return repository.save(admin);
    }

    @Override
    public Admin update(Long id, Admin admin) {
        return repository.findById(id)
                .map(existing -> {
                    admin.setId(id);
                    return repository.save(admin);
                })
                .orElseThrow(() -> new RuntimeException("Admin not found"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    @Override
    public Optional<Admin> findByEmail(String email) {
        return repository.findByEmail(email);
    }

    @Override
    public List<Map<String, Object>> getPendingRequests() {
        List<DemandeOuverture> pendingDemandes = demandeOuvertureService.findByStatutDemande(StatutDemande.EN_ATTENTE);
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (DemandeOuverture demande : pendingDemandes) {
            Map<String, Object> requestData = new HashMap<>();
            requestData.put("id", demande.getId());
            requestData.put("dateDemande", demande.getDateDemande());
            requestData.put("statutDemande", demande.getStatutDemande());
            
            if (demande.getClient() != null) {
                requestData.put("clientId", demande.getClient().getId());
                requestData.put("clientNom", demande.getClient().getNom());
                requestData.put("clientPrenom", demande.getClient().getPrenom());
                requestData.put("clientEmail", demande.getClient().getEmail());
                requestData.put("clientTelephone", demande.getClient().getTelephoneMobile());
            }
            
            result.add(requestData);
        }
        
        return result;
    }

    @Override
    public void approveRequest(Long requestId) {
        DemandeOuverture demande = demandeOuvertureService.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Demande not found"));
        
        demande.setStatutDemande(StatutDemande.VALIDE);
        demandeOuvertureService.save(demande);
        
        // Send approval email to client
        if (demande.getClient() != null && demande.getClient().getEmail() != null) {
            emailService.sendApprovalEmail(demande.getClient().getEmail(), demande.getClient().getNom(), demande.getClient().getPrenom());
        }
    }

    @Override
    public void rejectRequest(Long requestId) {
        DemandeOuverture demande = demandeOuvertureService.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Demande not found"));
        
        demande.setStatutDemande(StatutDemande.REJETEE);
        demandeOuvertureService.save(demande);
        
        // Send rejection email to client
        if (demande.getClient() != null && demande.getClient().getEmail() != null) {
            emailService.sendRejectionEmail(demande.getClient().getEmail(), demande.getClient().getNom(), demande.getClient().getPrenom());
        }
    }
}
