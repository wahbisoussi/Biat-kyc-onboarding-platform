package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.CompteEpargne;
import org.ms.apigateway.projetbiatbackend.service.ICompteEpargneService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compteepargnes")
public class CompteEpargneController {

    @Autowired
    private ICompteEpargneService compteEpargneService;

    @GetMapping
    public List<CompteEpargne> getAllCompteEpargnes() {
        return compteEpargneService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CompteEpargne> getCompteEpargneById(@PathVariable Long id) {
        return compteEpargneService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public CompteEpargne createCompteEpargne(@RequestBody CompteEpargne compteEpargne) {
        return compteEpargneService.save(compteEpargne);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CompteEpargne> updateCompteEpargne(@PathVariable Long id, @RequestBody CompteEpargne compteEpargne) {
        try {
            CompteEpargne updated = compteEpargneService.update(id, compteEpargne);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompteEpargne(@PathVariable Long id) {
        compteEpargneService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
