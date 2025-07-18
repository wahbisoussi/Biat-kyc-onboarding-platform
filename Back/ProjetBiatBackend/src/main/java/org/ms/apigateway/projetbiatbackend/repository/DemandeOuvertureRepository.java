package org.ms.apigateway.projetbiatbackend.repository;

import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DemandeOuvertureRepository extends JpaRepository<DemandeOuverture, Long> {}
