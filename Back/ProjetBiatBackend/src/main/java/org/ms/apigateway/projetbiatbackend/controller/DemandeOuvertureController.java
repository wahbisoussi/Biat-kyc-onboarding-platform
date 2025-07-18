package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.service.IDemandeOuvertureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/demandesouverture")
public class DemandeOuvertureController {

    @Autowired
    private IDemandeOuvertureService demandeOuvertureService;

    @GetMapping
    public List<DemandeOuverture> getAllDemandes() {
        return demandeOuvertureService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DemandeOuverture> getDemandeById(@PathVariable Long id) {
        return demandeOuvertureService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public DemandeOuverture createDemande(@RequestBody DemandeOuverture demandeOuverture) {
        return demandeOuvertureService.save(demandeOuverture);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DemandeOuverture> updateDemande(@PathVariable Long id, @RequestBody DemandeOuverture demandeOuverture) {
        try {
            DemandeOuverture updated = demandeOuvertureService.update(id, demandeOuverture);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDemande(@PathVariable Long id) {
        demandeOuvertureService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
