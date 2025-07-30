package org.ms.apigateway.projetbiatbackend.service;
import java.util.List;
import java.util.Optional;
import org.ms.apigateway.projetbiatbackend.entity.Client;

public interface IClientService {
    List<Client> findAll();
    Optional<Client> findById(Long id);
    Client save(Client client);
    Client update(Long id, Client client);
    void deleteById(Long id);
    Optional<Client> findByEmail(String email);
}
