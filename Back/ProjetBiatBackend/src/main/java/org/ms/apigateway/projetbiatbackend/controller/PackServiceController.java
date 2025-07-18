package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.PackService;
import org.ms.apigateway.projetbiatbackend.service.IPackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packservices")
public class PackServiceController {

    @Autowired
    private IPackService packService;

    @GetMapping
    public List<PackService> getAllPacks() {
        return packService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PackService> getPackById(@PathVariable Long id) {
        return packService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public PackService createPack(@RequestBody PackService packServiceEntity) {
        return packService.save(packServiceEntity);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PackService> updatePack(@PathVariable Long id, @RequestBody PackService packServiceEntity) {
        try {
            PackService updated = packService.update(id, packServiceEntity);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePack(@PathVariable Long id) {
        packService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
