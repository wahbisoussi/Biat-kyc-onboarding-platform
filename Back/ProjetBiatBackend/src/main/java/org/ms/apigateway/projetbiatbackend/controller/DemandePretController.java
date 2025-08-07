package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandePret;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.service.ClientServiceImpl;
import org.ms.apigateway.projetbiatbackend.service.IDemandePretService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/demandes-pret")
@CrossOrigin(origins = "http://localhost:4200")
public class DemandePretController {

    @Autowired
    private IDemandePretService demandePretService;
    @Autowired
    private ClientServiceImpl clientServiceImpl;

    @GetMapping
    public List<DemandePret> getAllDemandes() {
        return demandePretService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DemandePret> getDemandeById(@PathVariable Long id) {
        return demandePretService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/client/{clientId}")
    public List<DemandePret> getDemandesByClient(@PathVariable Long clientId) {
        return demandePretService.findByClientId(clientId);
    }

    @GetMapping("/statut/{statut}")
    public List<DemandePret> getDemandesByStatut(@PathVariable StatutDemande statut) {
        return demandePretService.findByStatutDemande(statut);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createDemande(@RequestBody Map<String, Object> demandeData) {
        try {
            DemandePret demande = new DemandePret();

            // Set basic fields
            demande.setMontantDemande(new java.math.BigDecimal(demandeData.get("montantDemande").toString()));
            demande.setMotifPret((String) demandeData.get("motifPret"));
            demande.setDateDemande(LocalDate.now());
            demande.setStatutDemande(StatutDemande.EN_ATTENTE);

            // Set client - Enhanced with proper validation
            Long clientId = Long.valueOf(demandeData.get("clientId").toString());
            Client client = clientServiceImpl.findById(clientId)
                    .orElseThrow(() -> new RuntimeException("Client non trouvé avec l'ID: " + clientId));
            demande.setClient(client);  // This is the critical line that was missing

            DemandePret savedDemande = demandePretService.save(demande);

            // Add client name to response for frontend confirmation
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Demande de prêt créée avec succès");
            response.put("demande", savedDemande);
            response.put("clientName", client.getPrenom() + " " + client.getNom());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de la création de la demande: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<Map<String, Object>> approveDemande(
            @PathVariable Long id,
            @RequestBody Map<String, Object> approvalData) {
        try {
            Long adminId = Long.valueOf(approvalData.get("adminId").toString());
            String commentaire = (String) approvalData.get("commentaire");
            
            DemandePret approvedDemande = demandePretService.approveRequest(id, adminId, commentaire);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Demande de prêt approuvée avec succès");
            response.put("demande", approvedDemande);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'approbation: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<Map<String, Object>> rejectDemande(
            @PathVariable Long id,
            @RequestBody Map<String, Object> rejectionData) {
        try {
            Long adminId = Long.valueOf(rejectionData.get("adminId").toString());
            String commentaire = (String) rejectionData.get("commentaire");
            
            DemandePret rejectedDemande = demandePretService.rejectRequest(id, adminId, commentaire);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Demande de prêt rejetée");
            response.put("demande", rejectedDemande);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors du rejet: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<DemandePret> updateDemande(@PathVariable Long id, @RequestBody DemandePret demande) {
        try {
            DemandePret updated = demandePretService.update(id, demande);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDemande(@PathVariable Long id) {
        demandePretService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
} 