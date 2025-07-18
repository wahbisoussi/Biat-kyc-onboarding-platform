package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.VersementInitial;
import org.ms.apigateway.projetbiatbackend.repository.VersementInitialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class VersementInitialServiceImpl implements IVersementInitialService {

    @Autowired
    private VersementInitialRepository repository;

    @Override
    public List<VersementInitial> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<VersementInitial> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public VersementInitial save(VersementInitial versementInitial) {
        return repository.save(versementInitial);
    }

    @Override
    public VersementInitial update(Long id, VersementInitial versementInitial) {
        return repository.findById(id)
                .map(existing -> {
                    versementInitial.setId(id);
                    return repository.save(versementInitial);
                })
                .orElseThrow(() -> new RuntimeException("Versement initial non trouvé"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
