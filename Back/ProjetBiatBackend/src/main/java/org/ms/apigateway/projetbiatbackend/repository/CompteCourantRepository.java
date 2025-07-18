package org.ms.apigateway.projetbiatbackend.repository;

import org.ms.apigateway.projetbiatbackend.entity.CompteCourant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CompteCourantRepository extends JpaRepository<CompteCourant, Long> {}
