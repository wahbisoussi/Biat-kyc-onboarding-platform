package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.ProduitBancaire;
import org.ms.apigateway.projetbiatbackend.service.IProduitBancaireService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/produitsbancaires")
public class ProduitBancaireController {

    @Autowired
    private IProduitBancaireService produitBancaireService;

    @GetMapping
    public List<ProduitBancaire> getAllProduits() {
        return produitBancaireService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProduitBancaire> getProduitById(@PathVariable Long id) {
        return produitBancaireService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ProduitBancaire createProduit(@RequestBody ProduitBancaire produitBancaire) {
        return produitBancaireService.save(produitBancaire);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProduitBancaire> updateProduit(@PathVariable Long id, @RequestBody ProduitBancaire produitBancaire) {
        try {
            ProduitBancaire updated = produitBancaireService.update(id, produitBancaire);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduit(@PathVariable Long id) {
        produitBancaireService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
