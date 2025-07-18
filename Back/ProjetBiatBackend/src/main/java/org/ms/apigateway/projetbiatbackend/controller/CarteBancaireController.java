package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.CarteBancaire;
import org.ms.apigateway.projetbiatbackend.service.ICarteBancaireService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cartes")
public class CarteBancaireController {

    @Autowired
    private ICarteBancaireService carteBancaireService;

    @GetMapping
    public List<CarteBancaire> getAllCartes() {
        return carteBancaireService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CarteBancaire> getCarteById(@PathVariable Long id) {
        return carteBancaireService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public CarteBancaire createCarte(@RequestBody CarteBancaire carte) {
        return carteBancaireService.save(carte);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CarteBancaire> updateCarte(@PathVariable Long id, @RequestBody CarteBancaire carte) {
        try {
            CarteBancaire updated = carteBancaireService.update(id, carte);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCarte(@PathVariable Long id) {
        carteBancaireService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
