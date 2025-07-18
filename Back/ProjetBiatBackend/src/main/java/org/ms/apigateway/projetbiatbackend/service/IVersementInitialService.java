package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.VersementInitial;
import java.util.List;
import java.util.Optional;

public interface IVersementInitialService {
    List<VersementInitial> findAll();
    Optional<VersementInitial> findById(Long id);
    VersementInitial save(VersementInitial versementInitial);
    VersementInitial update(Long id, VersementInitial versementInitial);
    void deleteById(Long id);
}
