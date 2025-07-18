package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.VersementInitial;
import org.ms.apigateway.projetbiatbackend.service.IVersementInitialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/versementsinitiaux")
public class VersementInitialController {

    @Autowired
    private IVersementInitialService versementInitialService;

    @GetMapping
    public List<VersementInitial> getAllVersements() {
        return versementInitialService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<VersementInitial> getVersementById(@PathVariable Long id) {
        return versementInitialService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public VersementInitial createVersement(@RequestBody VersementInitial versementInitial) {
        return versementInitialService.save(versementInitial);
    }

    @PutMapping("/{id}")
    public ResponseEntity<VersementInitial> updateVersement(@PathVariable Long id, @RequestBody VersementInitial versementInitial) {
        try {
            VersementInitial updated = versementInitialService.update(id, versementInitial);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVersement(@PathVariable Long id) {
        versementInitialService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
