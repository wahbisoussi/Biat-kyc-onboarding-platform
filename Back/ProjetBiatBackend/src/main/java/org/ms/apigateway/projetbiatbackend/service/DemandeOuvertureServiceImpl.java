package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.repository.DemandeOuvertureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DemandeOuvertureServiceImpl implements IDemandeOuvertureService {

    @Autowired
    private DemandeOuvertureRepository repository;

    @Override
    public List<DemandeOuverture> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<DemandeOuverture> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public DemandeOuverture save(DemandeOuverture demandeOuverture) {
        return repository.save(demandeOuverture);
    }

    @Override
    public DemandeOuverture update(Long id, DemandeOuverture demandeOuverture) {
        return repository.findById(id)
                .map(existing -> {
                    demandeOuverture.setId(id);
                    return repository.save(demandeOuverture);
                })
                .orElseThrow(() -> new RuntimeException("Demande non trouvée"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<DemandeOuverture> findByStatutDemande(StatutDemande statut) {
        return repository.findByStatutDemande(statut);
    }

    @Override
    public List<DemandeOuverture> findByClient(org.ms.apigateway.projetbiatbackend.entity.Client client) {
        return repository.findByClient(client);
    }
}
