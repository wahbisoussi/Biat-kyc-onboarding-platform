package org.ms.apigateway.projetbiatbackend.repository;

import org.ms.apigateway.projetbiatbackend.entity.VersementInitial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VersementInitialRepository extends JpaRepository<VersementInitial, Long> {}
