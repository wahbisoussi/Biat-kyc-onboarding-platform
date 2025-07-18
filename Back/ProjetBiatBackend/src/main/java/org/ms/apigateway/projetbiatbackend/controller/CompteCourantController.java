package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.CompteCourant;
import org.ms.apigateway.projetbiatbackend.service.ICompteCourantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comptecourants")
public class CompteCourantController {

    @Autowired
    private ICompteCourantService compteCourantService;

    @GetMapping
    public List<CompteCourant> getAllCompteCourants() {
        return compteCourantService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CompteCourant> getCompteCourantById(@PathVariable Long id) {
        return compteCourantService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public CompteCourant createCompteCourant(@RequestBody CompteCourant compteCourant) {
        return compteCourantService.save(compteCourant);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CompteCourant> updateCompteCourant(@PathVariable Long id, @RequestBody CompteCourant compteCourant) {
        try {
            CompteCourant updated = compteCourantService.update(id, compteCourant);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompteCourant(@PathVariable Long id) {
        compteCourantService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
